import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const reference = searchParams.get("reference");

    if (!reference) {
      return NextResponse.json({ error: "Missing reference" }, { status: 400 });
    }

    // ✅ Verify with Paystack
    const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      },
    });

    const data = await res.json();

    if (!data.status) {
      return NextResponse.json({
        status: "failed",
        reference,
        message: "Invalid Paystack response",
        data,
      });
    }

    const { metadata, status: paymentStatus } = data.data;
    const { orderIds, userId, appId } = metadata || {};

    if (appId !== "otashop" || !orderIds || !userId) {
      return NextResponse.json(
        { error: "Invalid metadata in payment verification" },
        { status: 400 }
      );
    }

    const orderIdsArray = Array.isArray(orderIds)
      ? orderIds
      : typeof orderIds === "string"
      ? orderIds.split(",")
      : [];

    // 🔒 Cross-check ownership before updating/deleting
    const orders = await prisma.order.findMany({
      where: { id: { in: orderIdsArray }, userId },
      select: { id: true },
    });

    if (orders.length !== orderIdsArray.length) {
      return NextResponse.json(
        { error: "Order verification failed. Some orders do not belong to user." },
        { status: 403 }
      );
    }

    if (paymentStatus === "success") {
      // ✅ Mark orders as paid
      await Promise.all(
        orderIdsArray.map((orderId) =>
          prisma.order.update({
            where: { id: orderId },
            data: { isPaid: true },
          })
        )
      );

      // ✅ Clear user cart
      await prisma.user.update({
        where: { id: userId },
        data: { cart: { set: [] } },
      });

      return NextResponse.json({
        status: "success",
        reference,
        message: "Payment verified, orders updated, and cart cleared",
        data: data.data,
      });
    } else {
      // ❌ Payment failed → delete orders
      await Promise.all(
        orderIdsArray.map((orderId) =>
          prisma.order.delete({
            where: { id: orderId },
          })
        )
      );

      return NextResponse.json({
        status: "failed",
        reference,
        message: "Payment failed, orders deleted",
        data: data.data,
      });
    }
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
