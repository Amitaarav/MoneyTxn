"use client";

import { ArrowUpRight, ArrowDownRight, Send, History } from "lucide-react";
import { useRouter } from "next/navigation";

const actions = [
  {
    title: "Add money (OnRamp)",
    description: "Deposit INR from HDFC or Axis",
    href: "/transfer",
    icon: ArrowUpRight,
    badgeClass:
      "bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7]",
  },
  {
    title: "Withdraw to bank",
    description: "OffRamp INR to linked bank",
    href: "/transfer",
    icon: ArrowDownRight,
    badgeClass:
      "bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24]",
  },
  {
    title: "P2P Send",
    description: "Pay any +91 mobile number",
    href: "/p2p",
    icon: Send,
    badgeClass:
      "bg-[#EAECE5] dark:bg-[#17211E] text-[#111815] dark:text-[#E7ECE9]",
  },
  {
    title: "Ledger history",
    description: "Inspect Processing & Success states",
    href: "/transaction",
    icon: History,
    badgeClass:
      "bg-[#EAECE5] dark:bg-[#17211E] text-[#42524B] dark:text-[#9CB0A7]",
  },
];

export default function QuickActions() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-1">
      {actions.map(({ title, description, href, icon: Icon, badgeClass }) => (
        <button
          key={title}
          type="button"
          onClick={() => router.push(href)}
          className="pressable w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-[#F5F6F2] dark:hover:bg-[#17211E] group text-left"
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${badgeClass}`}
          >
            <Icon size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight">
              {title}
            </p>
            <p className="text-[12px] text-[#55665F] dark:text-[#8CA097]">
              {description}
            </p>
          </div>
          <ArrowUpRight
            size={14}
            className="text-[#8A9B93] group-hover:text-[#0A4D3C] dark:group-hover:text-[#22A67E] flex-shrink-0 transition-colors duration-150"
          />
        </button>
      ))}
    </div>
  );
}
