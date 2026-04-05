import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import authAdmin from "@/middlewares/authAdmin";
import prisma from "@/lib/prisma";

// Get Dashboard Data for Admin (total orders, total stores, total products, total revenue)
export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    const isAdmin = await authAdmin(userId);

    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get total orders
    const totalOrders = await prisma.order.count();

    // Get total stores on app
    const totalStores = await prisma.store.count();

    // Get all orders including only createdAt and total & calculate total revenue
    const allOrders = await prisma.order.findMany({
      select: {
        createdAt: true,
        total: true,
      },
    });

    let totalRevenue = 0;
    allOrders.forEach((order) => {
      totalRevenue += order.total;
    });

    const revenue = totalRevenue.toFixed(2);

    // Total products on app
    const totalProducts = await prisma.product.count();

    const DashboardData = {
      orders: totalOrders,
      stores: totalStores,
      products: totalProducts,
      revenue,
      allOrders,
    };

    // 👇 wrap in "dashboardData" so frontend works
    return NextResponse.json({ dashboardData: DashboardData }, { status: 200 });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: error.code || error.message || "Something went wrong" },
      { status: 400 }
    );
  }
}
