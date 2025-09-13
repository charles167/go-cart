
import imagekit from "@/configs/imagekit";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";


// Add a new product to a store

export async function POST(request) {
    try {
        const { userId} = getAuth (request);
        const storeId = await  authSeller (userId)

        if (!storeId) {
            return NextResponse.json({error: "unauthorized"}, {status: 401});
        }

        // Get the data from the form
        const fromData = await request.formData();
        const name = fromData.get("name");
        const description = fromData.get("description");
         const mrp = Number (fromData.get("mrp")) ;
        const price =  Number (fromData.get("price")) ;
        const category = fromData.get("category");
       
        const image = fromData.getAll("image");      
        
        
        if (!name || !description || !mrp || !price || !category || image.length < 1) {

            return  NextResponse.json({error: "missing product details"}, {status: 400});
        }


        // Upload images to imagekit
        const imageUrls = await Promise.all(image.map (async (imgage) => {
            const buffer = Buffer. from (await imgage.arrayBuffer());
            const response = await imagekit.upload({
                file: buffer,
                fileName: `image.name`,
                folder: "products",
            });
            const url = imagekit.url({
                path: response.filePath,
                transformation: [
                    { quality: "auto" },
                    { format: "webp" },
                        { width: "1024" },
                ],
            });
            return url;
        }))



        await prisma.product.create({
            data: {
                name,
                description,
                mrp,    
                price,
                category,
                images: imageUrls,
                storeId: storeId,
            },
        });

        return NextResponse.json({message: "product added successfully"}, {status: 201});
        
    } catch (error) {
        console.error(error);
        return NextResponse.json({error: error.code  || error.message}, {status: 400});
    }
}



// Get all products of a  seller's store
export async function GET(request) {
    try {
        const { userId} = getAuth (request);
        const storeId = await  authSeller (userId)

        if (!storeId) {
            return NextResponse.json({error: "unauthorized"}, {status: 401});
        }
        const products = await prisma.product.findMany({
            where: {
                storeId: storeId,
            },
        });
        return NextResponse.json({products}, {status: 200});
    } catch (error) {
        console.error(error);
        return NextResponse.json({error: error.code  || error.message}, {status: 400});
    }
}