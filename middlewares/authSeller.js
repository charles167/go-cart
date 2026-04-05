// middlewares/authSeller.js
import prisma from "@/lib/prisma";

export default async function authSeller(userId) {
  try {
    if (!userId) return null;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { store: true },
    });

    if (!user || !user.store) return null;
    if (user.store.status !== "approved") return null;

    console.log("✅ Seller Store ID:", user.store.id); // debug log
    return user.store.id; // must return String ID
  } catch (error) {
    console.error("Auth seller error:", error);
    return null;
  }
}
