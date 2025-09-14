import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/store/data?username=some-store
export async function GET(request) {
  try {
    // Get store username from query params
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username")?.toLowerCase();

    if (!username) {
      return NextResponse.json({ error: "missing username" }, { status: 400 });
    }

    // Get store info and inStock products with ratings
    const store = await prisma.store.findUnique({
      where: { username, isActive: true },
      include: {
        Product: { include: { ratings: true } },
      },
    });

    if (!store) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 });
    }

    return NextResponse.json({ store }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
