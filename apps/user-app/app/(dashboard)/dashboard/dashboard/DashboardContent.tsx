"use client";

import {
  IndianRupee,
  Lock,
  Plus,
  Wallet,
  Send,
  History,
} from "lucide-react";
import { useRouter } from "next/navigation";
import RecentTransactions from "./RecentTransactions";
import SpendingChart from "./SpendingChart";
import QuickActions from "./QuickActions";

interface DashboardContentProps {
  balance: { amount: number; locked: number };
  recentTransactions: any[];
  spendingStats: any[];
}

const formatINR = (paise: number) =>
  (paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function DashboardContent({
  balance,
  recentTransactions,
  spendingStats,
}: DashboardContentProps) {
  const router = useRouter();
  const available = formatINR(balance.amount);
  const locked = formatINR(balance.locked);
  const total = formatINR(balance.amount + balance.locked);

  const stats = [
    {
      title: "Available Balance",
      value: `₹${available}`,
      sub: "Ready for P2P or payout",
      icon: IndianRupee,
      badgeClass:
        "bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7]",
    },
    {
      title: "Locked Balance",
      value: `₹${locked}`,
      sub: "Pending bank settlement",
      icon: Lock,
      badgeClass:
        "bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24]",
    },
    {
      title: "Total Wallet",
      value: `₹${total}`,
      sub: "Available + Locked INR",
      icon: Wallet,
      badgeClass:
        "bg-[#EAECE5] dark:bg-[#17211E] text-[#24322C] dark:text-[#CBD6D1]",
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl">
      {/* Header strip */}
      <div className="bg-[#0A3D30] dark:bg-[#0E241E] rounded-2xl p-6 sm:p-8 border border-[#125242] dark:border-[#1B3D32] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="space-y-1.5">
          <h1 className="font-display text-[26px] sm:text-[32px] font-semibold text-white leading-tight tracking-tight">
            Your INR Wallet
          </h1>
          <p className="text-[14px] text-[#B7D7CC] max-w-md">
            Send money to any +91 mobile number, add bank funds, or inspect live ledger settlements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => router.push("/p2p")}
            className="pressable inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13.5px] font-medium px-4 py-2.5 rounded-xl"
          >
            <Send size={14} />
            <span>P2P Send</span>
          </button>
          <button
            type="button"
            onClick={() => router.push("/transfer")}
            className="pressable inline-flex items-center gap-2 bg-[#22A67E] hover:bg-[#1B8A68] text-[#052B22] text-[13.5px] font-semibold px-4 py-2.5 rounded-xl"
          >
            <Plus size={14} />
            <span>Add Money</span>
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(({ title, value, sub, icon: Icon, badgeClass }) => (
          <div
            key={title}
            className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#55665F] dark:text-[#92A69E]">
                {title}
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${badgeClass}`}
              >
                <Icon size={15} />
              </div>
            </div>
            <div>
              <div className="text-[26px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-none tracking-tight tabular-nums">
                {value}
              </div>
              <p className="mt-1.5 text-[12px] text-[#64766E] dark:text-[#8CA097]">
                {sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#111816]">
            <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Monthly activity
              </h2>
            </div>
            <SpendingChart stats={spendingStats} />
          </div>

          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#111816]">
            <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26] flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Recent transactions
              </h2>
              <button
                type="button"
                onClick={() => router.push("/transaction")}
                className="pressable inline-flex items-center gap-1.5 text-[12.5px] text-[#0A4D3C] dark:text-[#22A67E] hover:underline font-semibold rounded-lg px-2 py-1"
              >
                <History size={13} />
                <span>View all</span>
              </button>
            </div>
            <RecentTransactions transactions={recentTransactions} />
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#111816] h-full">
            <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Quick actions
              </h2>
            </div>
            <div className="p-3">
              <QuickActions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
