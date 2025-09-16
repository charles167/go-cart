import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";

// ========================
// POST /api/orders → Place an order
// ========================
export async function POST(request) {
  try {
    const { userId, has } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const { addressId, items, couponCode, paymentMethod } = await request.json();

    if (!addressId || !paymentMethod || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "missing order details." }, { status: 400 });
    }

    // 🔹 Validate coupon
    let coupon = null;
    if (couponCode) {
      coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (!coupon) {
        return NextResponse.json({ error: "Coupon not found" }, { status: 400 });
      }

      // New user coupon
      if (coupon.forNewUser) {
        const orders = await prisma.order.findMany({ where: { userId } });
        if (orders.length > 0) {
          return NextResponse.json({ error: "Coupon valid for new users only" }, { status: 400 });
        }
      }

      // Member coupon
      const isPlusPlan = has({ plan: "plus" });
      if (coupon.forMember && !isPlusPlan) {
        return NextResponse.json({ error: "Coupon valid for members only" }, { status: 400 });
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
    let isShippingFeeAdded = false;
    let fullAmount = 0;

    // 🔹 Create orders
    for (const [storeId, sellerItems] of ordersByStore.entries()) {
      let total = sellerItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

      if (coupon) {
        total -= (total * coupon.discount) / 100;
      }

      if (!has({ plan: "plus" }) && !isShippingFeeAdded) {
        total += 5; // flat shipping fee
        isShippingFeeAdded = true;
      }

      fullAmount += total;

      const order = await prisma.order.create({
        data: {
          userId,
          storeId,
          addressId,
          total: parseFloat(total.toFixed(2)),
          paymentMethod,
          isCouponUsed: !!coupon,
          couponCode: coupon ? coupon.code : null, // store only code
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
    }

    // 🔹 Stripe Payment
    if (paymentMethod === "STRIPE") {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-06-20" });
      const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: { name: "Order" },
              unit_amount: Math.round(fullAmount * 100),
            },
            quantity: 1,
          },
        ],
        expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 mins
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
      data: { cart: { set: [] } },
    });

    return NextResponse.json({ message: "Orders placed successfully", orderIds });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 400 });
  }
}

// ========================
// GET /api/orders → Fetch user’s orders
// ========================
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: { include: { product: true } },
        address: true, // ⚠️ Check your Prisma schema relation name!
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 400 });
  }
}
