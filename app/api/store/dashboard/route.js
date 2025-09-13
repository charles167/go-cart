import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";

// Get Dashboard Data for Seller (total orders, total earnings, total products, ratings)
export async function GET(request) {
  try {
    const { userId } = getAuth(request);

    // Validate if user is a seller
    const storeId = await authSeller(userId);

    // Get all orders for seller
    const orders = await prisma.order.findMany({
      where: { storeId },
    });

    // Get all products for seller
    const products = await prisma.product.findMany({
      where: { storeId },
    });

    // Get all ratings for these products
    const ratings = await prisma.rating.findMany({
      where: { productId: { in: products.map((product) => product.id) } },
      include: {
        user: true,
        product: true,
      },
    });

    // Build dashboard data
    const dashboardData = {
      ratings,
      totalOrders: orders.length,
      totalEarnings: Math.round(
        orders.reduce((acc, order) => acc + (order.total || 0), 0)
      ),
      totalProducts: products.length,
    };

    return NextResponse.json({ dashboardData }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
