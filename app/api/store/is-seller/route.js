import prisma from "@/lib/prisma";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";



// Auth seller

export async function GET(request) {
    try {
        const {userId} = getAuth (request);
        const isSeller = await  authSeller (userId)
        
        if (!isSeller){
            return NextResponse.json ({error: "not authorized"}, {status: 401});
        }

        const store = await prisma.store.findFirst({
            where: {
                userId: userId,
            },
        });

        return NextResponse.json ({isSeller,StoreInfo})


    } catch (error) {
        console.error(error);
        return NextResponse.json ({error:error.code || error.message}, {status: 400});        
    }
}



