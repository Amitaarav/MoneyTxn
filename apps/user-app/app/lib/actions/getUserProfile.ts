"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";

export async function getUserProfile() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return null;
  }

  try {
    const user = await prisma.user.findFirst({
      where: {
        id: session.user.id,
        deletedAt: null,
      },
      include: {
        balance: true,
      },
    });

    if (!user) return null;

    return {
      id: user.id,
      name: user.name || "User",
      email: user.email || "No email linked",
      number: user.number,
      balance: user.balance?.amount || 0,
      locked: user.balance?.locked || 0,
    };
  } catch (e) {
    console.error("Failed to fetch user profile:", e);
    return null;
  }
}
