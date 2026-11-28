"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export interface TransactionType {
  id: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: Date;
  status: string;
}

export async function getTransactions() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return [];
  }

  try {
    const rampTxns = await prisma.rampTransaction.findMany({
      where: { userId },
      orderBy: { startTime: "desc" },
      take: 50,
    });

    const p2pSent = await prisma.p2PTransfer.findMany({
      where: { fromUserId: userId },
      include: { toUser: true },
      orderBy: { initiatedAt: "desc" },
      take: 50,
    });

    const p2pReceived = await prisma.p2PTransfer.findMany({
      where: { toUserId: userId },
      include: { fromUser: true },
      orderBy: { initiatedAt: "desc" },
      take: 50,
    });

    const combinedTransactions: TransactionType[] = [
      ...rampTxns.map((t) => ({
        id: t.id,
        type: t.type === "OnRamp" ? ("income" as const) : ("expense" as const),
        category: t.type === "OnRamp" ? "Wallet Load" : "Withdrawal",
        description:
          t.type === "OnRamp"
            ? `Added via ${t.provider}`
            : `Withdrawn to ${t.provider}`,
        amount: t.amount,
        date: t.startTime,
        status: t.status,
      })),
      ...p2pSent.map((t) => ({
        id: t.id,
        type: "expense" as const,
        category: "Transfer",
        description: `Sent to ${t.toUser.name || t.toUser.number}`,
        amount: t.amount,
        date: t.initiatedAt,
        status: t.status,
      })),
      ...p2pReceived.map((t) => ({
        id: t.id,
        type: "income" as const,
        category: "Transfer",
        description: `Received from ${t.fromUser.name || t.fromUser.number}`,
        amount: t.amount,
        date: t.initiatedAt,
        status: t.status,
      })),
    ].sort((a, b) => b.date.getTime() - a.date.getTime());

    return combinedTransactions;
  } catch (e) {
    console.error("Failed to fetch transactions:", e);
    return [];
  }
}
