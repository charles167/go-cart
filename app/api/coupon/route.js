import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Browser-friendly GET
export async function GET() {
  return NextResponse.json({ message: "Please use POST to verify a coupon" });
}

// POST: coupon verification
export async function POST(request) {
  try {
    // Clerk authentication
    const { userId, has } = getAuth(request);

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { code } = await request.json();
    if (!code) {
      return NextResponse.json({ error: "Coupon code is required" }, { status: 400 });
    }

    // Find coupon
    const coupon = await prisma.coupon.findFirst({
      where: { code: code.toUpperCase(), expiresAt: { gt: new Date() } }
    });

    if (!coupon) {
      return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
    }

    // New user only
    if (coupon.forNewUser) {
      const orders = await prisma.order.findMany({ where: { userId } });
      if (orders.length > 0) {
        return NextResponse.json({ error: "Coupon valid for new users only" }, { status: 400 });
      }
    }

    // Member-only coupon
    if (coupon.forMember) {
      // Using Clerk's `has` function to check plan
      const hasPlusPlan = has({ plan: 'plus' });
      if (!hasPlusPlan) {
        return NextResponse.json({ error: "Coupon valid for members only" }, { status: 400 });
      }
    }

    return NextResponse.json({ coupon });

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.code || err.message || "Something went wrong" },
      { status: 400 }
    );
  }
}
