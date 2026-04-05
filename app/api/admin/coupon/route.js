import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { getAuth } from "@clerk/nextjs/server"
import authAdmin from "@/middlewares/authAdmin"
import { inngest } from "@/inngest/client"

// Add new coupon
export async function POST(request) {
  try {
    const { userId } = getAuth(request)
    const isAdmin = await authAdmin(userId)

    if (!isAdmin) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 })
    }

    const { coupon } = await request.json()
    coupon.code = coupon.code.toUpperCase()

    await prisma.coupon.create({
      data: coupon,
    }).then(async (coupon) => {
        // Run Inngest Sheduler Funtion to delete coupon on expire 
        await inngest.send({
            name : "app/coupon.expired",
            data:{
                code:coupon.code,
                expires_at: coupon.expiresAt,
            }
        })

    }) 

    return NextResponse.json({ message: "Coupon added successfully" }, { status: 200 })
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// Delete coupon /api/coupon?code=COUPONCODE
export async function DELETE(request) {
  try {
    const { userId } = getAuth(request)
    const isAdmin = await authAdmin(userId)

    if (!isAdmin) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const code = searchParams.get("code")

    if (!code) {
      return NextResponse.json({ error: "missing coupon code" }, { status: 400 })
    }

    await prisma.coupon.delete({
      where: { code },
    })

    return NextResponse.json({ message: "Coupon deleted successfully" }, { status: 200 })
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

// Get all coupons
export async function GET(request) {
  try {
    const { userId } = getAuth(request)
    const isAdmin = await authAdmin(userId)

    if (!isAdmin) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 })
    }

    const coupons = await prisma.coupon.findMany({})
    return NextResponse.json({ coupons }, { status: 200 })
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
