"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";

export async function createOffRampTransaction(amount: number, provider: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user || !session.user?.id) {
    return {
      message: "User not authenticated",
    };
  }

  const userId = session.user.id;
  const paise = Math.round(amount * 100);
  const token =
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

  try {
    await prisma.$transaction(async (tx) => {
      const balance = await tx.balance.findUnique({
        where: { userId },
      });

      if (!balance || balance.amount < paise) {
        throw new Error("Insufficient funds");
      }

      await tx.balance.update({
        where: { userId },
        data: {
          amount: { decrement: paise },
          locked: { increment: paise },
        },
      });

      await tx.rampTransaction.create({
        data: {
          userId,
          type: "OffRamp",
          amount: paise,
          provider: provider.toLowerCase(),
          status: "Processing",
          startTime: new Date(),
          token,
        },
      });
    });

    return {
      message: "Off ramp transaction added",
    };
  } catch (e: any) {
    return {
      message: e.message || "Error processing withdrawal",
    };
  }
}
