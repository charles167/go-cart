// import prisma from "@/lib/prisma";
// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// if (!process.env.STRIPE_SECRET_KEY) {
//   throw new Error("Missing STRIPE_SECRET_KEY in environment variables");
// }

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//   apiVersion: "2024-06-20",
// });

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// export async function POST(request) {
//   try {
//     const body = await request.text();
//     const sig = request.headers.get("stripe-signature");

//     if (!sig) {
//       return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
//     }

//     const event = stripe.webhooks.constructEvent(
//       body,
//       sig,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );

//     const handlePaymentIntent = async (paymentIntentId, isPaid) => {
//       const sessions = await stripe.checkout.sessions.list({
//         payment_intent: paymentIntentId,
//         limit: 1,
//       });

//       if (!sessions.data.length) return;

//       const { orderIds, userId, appId } = sessions.data[0].metadata;
//       if (appId !== "gocart") return;

//       const orderIdsArray = orderIds.split(",");

//       if (isPaid) {
//         await Promise.all(
//           orderIdsArray.map((orderId) =>
//             prisma.order.update({
//               where: { id: orderId },
//               data: { isPaid: true },
//             })
//           )
//         );

//         await prisma.user.update({
//           where: { id: userId },
//           data: { cart: { set: [] } },
//         });
//       } else {
//         await Promise.all(
//           orderIdsArray.map((orderId) =>
//             prisma.order.delete({ where: { id: orderId } })
//           )
//         );
//       }
//     };

//     switch (event.type) {
//       case "payment_intent.succeeded":
//         await handlePaymentIntent(event.data.object.id, true);
//         break;
//       case "payment_intent.payment_failed":
//         await handlePaymentIntent(event.data.object.id, false);
//         break;
//       default:
//         console.log("Unhandled event type:", event.type);
//     }

//     return NextResponse.json({ received: true });
//   } catch (error) {
//     console.error("Stripe Webhook Error:", error.message);
//     return NextResponse.json({ error: error.message }, { status: 400 });
//   }
// }
// app/api/paystack-webhook/route.js
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // needed for raw body

export async function POST(request) {
  try {
    const body = await request.json();
    const event = body.event;
    const data = body.data;

    if (event === "charge.success") {
      const { metadata } = data;
      const { orderIds, userId, appId } = metadata || {};

      if (appId !== "gocart") return NextResponse.json({ ignored: true });

      const orderIdsArray = orderIds || [];

      // Mark orders as paid
      await Promise.all(
        orderIdsArray.map((orderId) =>
          prisma.order.update({
            where: { id: orderId },
            data: { isPaid: true },
          })
        )
      );

      await prisma.user.update({
        where: { id: userId },
        data: { cart: { set: [] } },
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Paystack Webhook Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
