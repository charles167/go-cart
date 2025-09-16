import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server"; // ✅ correct import
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { userId } = getAuth(request); // Clerk extracts user from request
    if (!userId) {
      return NextResponse.json({ isSeller: false, message: "No userId found" }, { status: 401 });
    }

    const isSeller = await authSeller(userId);

    if (!isSeller) {
      return NextResponse.json(
        { isSeller: false, message: "Not authorized" },
        { status: 401 }
      );
    }

    const store = await prisma.store.findFirst({
      where: { userId },
    });

    return NextResponse.json({ isSeller: true, storeInfo: store });
  } catch (error) {
    console.error("❌ API /is-seller error:", error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 500 }
    );
  }
}
