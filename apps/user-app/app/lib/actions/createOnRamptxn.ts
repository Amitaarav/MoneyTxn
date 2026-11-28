"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";
import { onRampSchema } from "../schemas";

export async function createOnRampTransaction(amount: number, provider: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user || !session.user?.id) {
    return {
      message: "User not authenticated",
    };
  }

  const { success } = onRampSchema.safeParse({ amount, provider });
  if (!success) {
    return {
      message: "Invalid input",
    };
  }

  const token =
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

  const userId = session.user.id;

  await prisma.rampTransaction.create({
    data: {
      userId,
      type: "OnRamp",
      amount: Math.round(amount * 100),
      provider: provider.toLowerCase(),
      status: "Processing",
      startTime: new Date(),
      token,
    },
  });

  return {
    message: "On ramp transaction added",
    token,
    userId,
  };
}
