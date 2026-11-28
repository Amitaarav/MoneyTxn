"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";
import { p2pTransferSchema } from "../schemas";
import crypto from "crypto";

class InsufficientFundsError extends Error {}

export async function p2pTransfer(to: string, amount: number) {
  const session = await getServerSession(authOptions);
  const from = session?.user?.id;
  if (!from) {
    return {
      message: "Please sign in to send money.",
    };
  }

  const { success } = p2pTransferSchema.safeParse({ to, amount });
  if (!success) {
    return {
      message: "Please enter a valid mobile number and amount.",
    };
  }

  try {
    const toUser = await prisma.user.findFirst({
      where: {
        number: to,
        deletedAt: null,
      },
    });

    if (!toUser) {
      return {
        message: "No MoneyTxn account found for that mobile number.",
      };
    }

    if (toUser.id === from) {
      return {
        message: "You cannot send money to your own account.",
      };
    }

    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT * FROM "balances" WHERE "userId" = ${from}::uuid FOR UPDATE;`;

      const fromBalance = await tx.balance.findUnique({
        where: { userId: from },
      });

      if (!fromBalance || fromBalance.amount < amount) {
        throw new InsufficientFundsError();
      }

      await tx.balance.update({
        where: { userId: from },
        data: { amount: { decrement: amount } },
      });

      await tx.balance.upsert({
        where: { userId: toUser.id },
        update: { amount: { increment: amount } },
        create: { userId: toUser.id, amount, locked: 0 },
      });

      const now = new Date();
      await tx.p2PTransfer.create({
        data: {
          fromUserId: from,
          toUserId: toUser.id,
          amount,
          status: "Success",
          idempotencyKey: crypto.randomUUID(),
          initiatedAt: now,
          settledAt: now,
        },
      });
    });

    return {
      message: "Transfer successful",
    };
  } catch (e) {
    if (e instanceof InsufficientFundsError) {
      return {
        message: "Insufficient wallet balance for this transfer.",
      };
    }
    console.error("P2P transfer failed:", e);
    return {
      message: "Unable to complete your transfer right now. Please try again.",
    };
  }
}
