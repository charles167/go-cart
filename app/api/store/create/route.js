import { getAuth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import imagekit from "@/configs/imagekit";
import { NextResponse } from "next/server";
import authSeller from "@/middlewares/authSeller";

export async function POST(request) {
  try {
    const { userId } = getAuth(request);

    // check if already has a store
    const storeId = await authSeller(userId);
    if (storeId) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const name = formData.get("name");
    const username = formData.get("username");
    const description = formData.get("description");
    const email = formData.get("email");
    const contact = formData.get("contact");
    const address = formData.get("address");
    const image = formData.get("image");

    if (!name || !username || !description || !email || !contact || !address || !image) {
      return NextResponse.json({ error: "missing store info" }, { status: 400 });
    }

    // check username
    const isUsernameTaken = await prisma.store.findFirst({
      where: { username: username.toLowerCase() },
    });
    if (isUsernameTaken) {
      return NextResponse.json({ error: "username is already taken" }, { status: 400 });
    }

    // upload image
    const buffer = Buffer.from(await image.arrayBuffer());
    const uploadResponse = await imagekit.upload({
      file: buffer,
      fileName: image.name || "store-logo",
      folder: "stores",
    });

    const optimizedImage = imagekit.url({
      path: uploadResponse.filePath,
      transformation: [{ quality: "auto", format: "webp", width: "512" }],
    });

    // create store
    const newStore = await prisma.store.create({
      data: {
        userId,
        name,
        description,
        username: username.toLowerCase(),
        email,
        contact,
        address,
        logo: optimizedImage, // ✅ fixed
      },
    });

    return NextResponse.json(
      { message: "applied, waiting for approval", store: newStore },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating store:", error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}

export async function GET(request) {
  try {
    const { userId } = getAuth(request);

    const store = await prisma.store.findFirst({ where: { userId } });

    if (store) {
      return NextResponse.json({ status: store.status });
    }

    return NextResponse.json({ status: "no-registered" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
