"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";
import { p2pTransferSchema } from "../schemas";
import crypto from "crypto";

export async function p2pTransfer(to: string, amount: number) {
  const session = await getServerSession(authOptions);
  const from = session?.user?.id;
  if (!from) {
    return {
      message: "User not authenticated",
    };
  }

  const { success } = p2pTransferSchema.safeParse({ to, amount });
  if (!success) {
    return {
      message: "Invalid input",
    };
  }

  const toUser = await prisma.user.findFirst({
    where: {
      number: to,
      deletedAt: null,
    },
  });

  if (!toUser) {
    return {
      message: "User not found",
    };
  }

  if (toUser.id === from) {
    return {
      message: "Cannot transfer to your own account",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT * FROM "balances" WHERE "userId" = ${from}::uuid FOR UPDATE;`;

      const fromBalance = await tx.balance.findUnique({
        where: { userId: from },
      });

      if (!fromBalance || fromBalance.amount < amount) {
        throw new Error("Insufficient funds");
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
  } catch (e: any) {
    return {
      message: e.message || "Error while sending",
    };
  }
}
