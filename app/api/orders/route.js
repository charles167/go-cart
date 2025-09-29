import prisma from "@/lib/prisma";
import { getAuth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request) {
  try {
    const { userId, has } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const user = await currentUser();
    const userEmail = user?.emailAddresses?.[0]?.emailAddress;
    if (!userEmail) {
      return NextResponse.json({ error: "User email not found" }, { status: 400 });
    }

    const { addressId, items, couponCode, paymentMethod } = await request.json();

    if (!addressId || !paymentMethod || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "missing order details." }, { status: 400 });
    }

    // 🔹 Validate coupon (same as your code) ...
    let coupon = null;
    if (couponCode) {
      coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (!coupon) {
        return NextResponse.json({ error: "Coupon not found" }, { status: 400 });
      }
      if (coupon.forNewUser) {
        const orders = await prisma.order.findMany({ where: { userId } });
        if (orders.length > 0) {
          return NextResponse.json({ error: "Coupon valid for new users only" }, { status: 400 });
        }
      }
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
          coupon: coupon ? { code: coupon.code, discount: coupon.discount } : {},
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

    // =============================
    // 🔹 STRIPE Payment
    // =============================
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

    // =============================
    // 🔹 PAYSTACK Payment
    // =============================
    if (paymentMethod === "PAYSTACK") {
      const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL;

      const response = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userEmail,
          amount: Math.round(fullAmount * 100), // kobo
          callback_url: `${origin}/verify`, // route to verify payment
          metadata: {
            orderIds,
            userId,
            appId: "gocart",
          },
        }),
      });

      const data = await response.json();
      if (!data.status) {
        return NextResponse.json({ error: "Paystack initialization failed", details: data }, { status: 400 });
      }

      return NextResponse.json({ authorization_url: data.data.authorization_url });
    }

    // =============================
    // Default → Cash on delivery
    // =============================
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
