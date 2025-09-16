import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
});

export async function POST(request) {
  try {
    // 🔹 Clerk auth (safe)
    let userId;
    try {
      ({ userId } = getAuth(request));
    } catch (err) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const { addressId, items, couponCode, paymentMethod } = await request.json();

    if (!addressId || !paymentMethod || !items?.length) {
      return NextResponse.json({ error: "missing order details." }, { status: 400 });
    }

    // 🔹 Validate coupon
    let coupon = null;
    if (couponCode) {
      coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (!coupon) {
        return NextResponse.json({ error: "Coupon not found" }, { status: 400 });
      }

      const previousOrders = await prisma.order.findMany({ where: { userId } });
      if (coupon.forNewUser && previousOrders.length > 0) {
        return NextResponse.json({ error: "Coupon valid for new users only" }, { status: 400 });
      }
    }

    // 🔹 Group orders by store
    const ordersByStore = new Map();
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.id } });
      if (!product) {
        return NextResponse.json({ error: `Product ${item.id} not found` }, { status: 400 });
      }
      if (!ordersByStore.has(product.storeId)) {
        ordersByStore.set(product.storeId, []);
      }
      ordersByStore.get(product.storeId).push({ ...item, price: product.price });
    }

    let orderIds = [];
    let totalAmount = 0;

    // 🔹 Create orders per store
    for (const [storeId, sellerItems] of ordersByStore.entries()) {
      let total = sellerItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

      if (coupon) {
        total -= (total * coupon.discount) / 100;
      }

      // Apply one-time shipping fee
      if (totalAmount === 0) {
        total += 5;
      }

      const order = await prisma.order.create({
        data: {
          userId,
          storeId,
          addressId,
          total: parseFloat(total.toFixed(2)),
          paymentMethod,
          isCouponUsed: !!coupon,
          orderItems: {
            create: sellerItems.map((item) => ({
              productId: item.id,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      orderIds.push(order.id);
      totalAmount += total;
    }

    // 🔹 Stripe Checkout
    if (paymentMethod === "STRIPE") {
      const origin = request.headers.get("origin");

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: { name: "Order" },
              unit_amount: Math.round(totalAmount * 100),
            },
            quantity: 1,
          },
        ],
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
        mode: "payment",
        success_url: `${origin}/loading?nextUrl=orders`,
        cancel_url: `${origin}/cart`,
        metadata: {
          orderIds: orderIds.join(","),
          userId,
          appId: "gocart",
        },
      });

      return NextResponse.json({ session });
    }

    // 🔹 Clear the cart
    await prisma.user.update({
      where: { id: userId },
      data: { cart: { set: [] } }, // or `cart: {}` depending on schema
    });

    return NextResponse.json({ message: "Orders placed successfully", orderIds });
  } catch (error) {
    console.error("Order error:", error);
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 400 });
  }
}
