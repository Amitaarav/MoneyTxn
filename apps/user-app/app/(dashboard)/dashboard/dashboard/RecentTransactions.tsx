"use client";

import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface Transaction {
  id: number | string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: Date;
  status: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center px-6">
        <div className="w-10 h-10 rounded-xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mb-3">
          <ArrowUpRight size={16} className="text-[#55665F] dark:text-[#8CA097]" />
        </div>
        <p className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-1">
          No transactions yet
        </p>
        <p className="text-[12.5px] text-[#64766E] dark:text-[#8CA097]">
          Add INR via bank transfer or send a P2P payment to see ledger entries here.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#EAECE5] dark:divide-[#1E2A26]">
      {transactions.map((t) => {
        const isIncome = t.type === "income";
        const Icon = isIncome ? ArrowUpRight : ArrowDownRight;

        const statusStyle =
          t.status === "Success"
            ? "bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7] border-[#CBE4DA] dark:border-[#1E473A]"
            : t.status === "Processing"
              ? "bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24] border-[#FDE68A] dark:border-[#5C3D0E]"
              : "bg-[#FEF2F2] dark:bg-[#2C1215] text-[#B91C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#5C2328]";

        return (
          <div
            key={t.id}
            className="flex items-center justify-between px-6 py-3.5 hover:bg-[#F9FAF8] dark:hover:bg-[#141D1A] transition-colors duration-150"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                  isIncome
                    ? "bg-[#EEF6F3] dark:bg-[#132B24] border-[#CBE4DA] dark:border-[#1E473A] text-[#0A4D3C] dark:text-[#6EE7B7]"
                    : "bg-[#F5F6F2] dark:bg-[#17211E] border-[#DCE2DC] dark:border-[#24312D] text-[#42524B] dark:text-[#9CB0A7]"
                }`}
              >
                <Icon size={15} />
              </div>

              <div className="min-w-0">
                <p className="text-[13.5px] font-medium text-[#111815] dark:text-[#E7ECE9] truncate">
                  {t.description}
                </p>
                <p className="text-[12px] text-[#64766E] dark:text-[#8CA097] mt-0.5">
                  {t.category}
                  <span className="mx-1.5 opacity-40">·</span>
                  {new Date(t.date).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <span
                className={`hidden sm:inline-flex text-[11px] font-semibold border rounded-full px-2.5 py-0.5 ${statusStyle}`}
              >
                {t.status}
              </span>

              <div className="text-right min-w-[92px]">
                <p
                  className={`text-[14px] font-semibold tabular-nums ${
                    isIncome
                      ? "text-[#0A4D3C] dark:text-[#34D399]"
                      : "text-[#111815] dark:text-[#E7ECE9]"
                  }`}
                >
                  {isIncome ? "+" : "−"}₹
                  {Math.abs(t.amount / 100).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
