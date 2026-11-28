"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: Date;
  status: string;
  description_details?: string;
}

export async function getDashboardData() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return {
      balance: { amount: 0, locked: 0 },
      recentTransactions: [],
      spendingStats: [],
    };
  }

  try {
    const balance = await prisma.balance.findUnique({
      where: { userId },
    });

    const rampTxns = await prisma.rampTransaction.findMany({
      where: { userId },
      orderBy: { startTime: "desc" },
      take: 5,
    });

    const p2pSent = await prisma.p2PTransfer.findMany({
      where: { fromUserId: userId },
      include: { toUser: true },
      orderBy: { initiatedAt: "desc" },
      take: 5,
    });

    const p2pReceived = await prisma.p2PTransfer.findMany({
      where: { toUserId: userId },
      include: { fromUser: true },
      orderBy: { initiatedAt: "desc" },
      take: 5,
    });

    const combinedTransactions: Transaction[] = [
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
    ]
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 5);

    const totalP2PSent = p2pSent.reduce((acc, t) => acc + t.amount, 0);
    const totalOffRamp = rampTxns
      .filter((t) => t.type === "OffRamp")
      .reduce((acc, t) => acc + t.amount, 0);
    const totalOutflow = totalP2PSent + totalOffRamp;

    const spendingStats =
      totalOutflow > 0
        ? [
            ...(totalP2PSent > 0
              ? [
                  {
                    category: "P2P Transfers",
                    amount: totalP2PSent,
                    percentage: Math.round((totalP2PSent / totalOutflow) * 100),
                    color: "bg-emerald-500",
                  },
                ]
              : []),
            ...(totalOffRamp > 0
              ? [
                  {
                    category: "Bank Withdrawals",
                    amount: totalOffRamp,
                    percentage: Math.round((totalOffRamp / totalOutflow) * 100),
                    color: "bg-amber-500",
                  },
                ]
              : []),
          ]
        : [];

    return {
      balance: {
        amount: balance?.amount || 0,
        locked: balance?.locked || 0,
      },
      recentTransactions: combinedTransactions,
      spendingStats,
    };
  } catch (e) {
    console.error("Failed to fetch dashboard data:", e);
    return {
      balance: { amount: 0, locked: 0 },
      recentTransactions: [],
      spendingStats: [],
    };
  }
}
