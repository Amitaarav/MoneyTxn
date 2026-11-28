"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";

class InsufficientFundsError extends Error {}

export async function createOffRampTransaction(amount: number, provider: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user || !session.user?.id) {
    return {
      message: "Please sign in to continue.",
    };
  }

  const paise = Math.round(amount * 100);
  if (!Number.isFinite(amount) || paise <= 0 || !provider?.trim()) {
    return {
      message: "Please enter a valid withdrawal amount and bank.",
    };
  }

  const userId = session.user.id;
  const token =
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

  try {
    await prisma.$transaction(async (tx) => {
      const balance = await tx.balance.findUnique({
        where: { userId },
      });

      if (!balance || balance.amount < paise) {
        throw new InsufficientFundsError();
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
  } catch (e) {
    if (e instanceof InsufficientFundsError) {
      return {
        message: "Insufficient wallet balance for this withdrawal.",
      };
    }
    console.error("OffRamp transaction failed:", e);
    return {
      message: "Unable to process your withdrawal right now. Please try again.",
    };
  }
}
