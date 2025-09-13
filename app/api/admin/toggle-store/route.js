



import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import authAdmin from "@/middlewares/authAdmin";
import prisma from "@/lib/prisma";





// Toggle Store isActive
export async function  POST(request) {
    try {
        const { userId } = getAuth(request);
        const isAdmin = await authAdmin(userId);
        if (!isAdmin) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { storeId } = await request.json();
        if (!storeId) {
            return NextResponse.json({ error: "missing storeId" }, { status: 400 });
        }

        // Find the store by ID
        const store = await prisma.store.findUnique({
            where: { id: storeId },
        });
        if (!store) {
            return NextResponse.json({ error: "Store not found" }, { status: 400 });
        }

        await prisma.store.update({
            where: { id: storeId },
            data: { isActive: !store.isActive },
        });

        return NextResponse.json({ message: "Store status toggled successfully" }, { status: 200 });
        
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 400 });
        
    }
}