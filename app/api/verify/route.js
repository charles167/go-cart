import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const reference = searchParams.get("reference");

    if (!reference) {
      return NextResponse.json({ error: "Missing reference" }, { status: 400 });
    }

    // ✅ Verify payment with Paystack
    const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      },
    });

    const data = await res.json();

    if (data.status && data.data.status === "success") {
      const { metadata } = data.data;
      const { orderIds, userId, appId } = metadata || {};

      if (appId === "gocart" && orderIds && userId) {
        const orderIdsArray = Array.isArray(orderIds)
          ? orderIds
          : typeof orderIds === "string"
          ? orderIds.split(",")
          : [];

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
      }

      return NextResponse.json({
        status: "success",
        reference,
        message: "Payment verified and orders updated",
        data: data.data,
      });
    } else {
      return NextResponse.json({
        status: "failed",
        reference,
        message: "Payment verification failed",
        data: data.data,
      });
    }
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
