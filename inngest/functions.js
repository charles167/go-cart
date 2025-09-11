import { inngest } from "./client";
import prisma from "@/lib/prisma";

// Inngest Function to save user data to a database
export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-create" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const { data } = event;

    // Get the first email address safely
    const email =
      data.email_addresses?.[0]?.email_address || `${data.id}@no-email.com`;

    await prisma.user.create({
      data: {
        id: data.id,
        email, // ✅ correct field
        name: `${data.first_name ?? ""} ${data.last_name ?? ""}`.trim(),
        image: data.image_url,
      },
    });
  }
);

// Inngest Function to update user data in database
export const syncUserUpdation = inngest.createFunction(
  { id: "sync-user-update" },
  { event: "clerk/user.updated" },
  async ({ event }) => {
    const { data } = event;

    const email =
      data.email_addresses?.[0]?.email_address || `${data.id}@no-email.com`;

    await prisma.user.update({
      where: {
        id: data.id,
      },
      data: {
        email,
        name: `${data.first_name ?? ""} ${data.last_name ?? ""}`.trim(),
        image: data.image_url,
      },
    });
  }
);

// Inngest Function to delete user data from database
export const syncUserDeletion = inngest.createFunction(
  { id: "sync-user-delete" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    const { data } = event;

    await prisma.user.delete({
      where: {
        id: data.id,
      },
    });
  }
);
