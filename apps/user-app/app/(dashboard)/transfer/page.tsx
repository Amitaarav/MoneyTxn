import { TransferActions } from "../../../components/TransferActions";
import { BalanceCard } from "../../../components/BalanceCard";
import { OnRampTransactions } from "../../../components/OnRampTransaction";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import prisma from "@repo/db/client";

async function getBalance() {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    if (!userId) return { amount: 0, locked: 0 };
    const balance = await prisma.balance.findUnique({
      where: { userId },
    });
    return { amount: balance?.amount || 0, locked: balance?.locked || 0 };
  } catch {
    return { amount: 0, locked: 0 };
  }
}

async function getOnRampTransactions() {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    if (!userId) return [];
    const txns = await prisma.rampTransaction.findMany({
      where: { userId, type: "OnRamp" },
      orderBy: { startTime: "desc" },
      take: 10,
    });
    return txns.map(
      (t: {
        startTime: Date | string;
        amount: number;
        status: string;
        provider: string;
      }) => ({
        time: new Date(t.startTime),
        amount: t.amount,
        status: t.status,
        provider: t.provider,
      })
    );
  } catch {
    return [];
  }
}

export default async function TransferPage() {
  const balance = await getBalance();
  const transactions = await getOnRampTransactions();

  return (
    <div className="max-w-5xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight leading-tight">
          Bank Transfers
        </h1>
        <p className="mt-1 text-[14px] text-[#55665F] dark:text-[#92A69E]">
          Add INR to your wallet via OnRamp or request an OffRamp payout to your bank.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <TransferActions />

          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] overflow-hidden">
            <OnRampTransactions transactions={transactions} />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
          <BalanceCard amount={balance.amount} locked={balance.locked} />

          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#EEF6F3] dark:bg-[#132B24] flex items-center justify-center">
                <ArrowUpRight
                  size={15}
                  className="text-[#0A4D3C] dark:text-[#6EE7B7]"
                />
              </div>
              <h2 className="text-[14px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Standard INR Limits
              </h2>
            </div>

            <div className="space-y-2.5 text-[13px]">
              {[
                { label: "Daily limit", value: "₹1,00,000" },
                { label: "Per transaction", value: "₹50,000" },
                { label: "Monthly limit", value: "₹10,00,000" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[#55665F] dark:text-[#92A69E]">{label}</span>
                  <span className="font-semibold text-[#111815] dark:text-[#E7ECE9] tabular-nums">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 bg-[#EEF6F3] dark:bg-[#132B24] border border-[#CBE4DA] dark:border-[#1E473A] rounded-xl px-3.5 py-3">
              <ShieldCheck
                size={14}
                className="text-[#0A4D3C] dark:text-[#6EE7B7] flex-shrink-0 mt-0.5"
              />
              <p className="text-[12px] text-[#0A4D3C] dark:text-[#D7EDE4] leading-relaxed">
                All OnRamp &amp; OffRamp entries are tracked in paise with explicit settlement status.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
