"use client";

import { useState } from "react";
import { AddMoney } from "./AddMoneyCard";
import { WithdrawMoney } from "./WithdrawMoneyCard";
import { PlusCircle, ArrowDownRight } from "lucide-react";

const tabs = [
  { id: "add", label: "Add money", Icon: PlusCircle },
  { id: "withdraw", label: "Withdraw", Icon: ArrowDownRight },
] as const;

type Tab = (typeof tabs)[number]["id"];

export function TransferActions() {
  const [activeTab, setActiveTab] = useState<Tab>("add");
  const activeIndex = tabs.findIndex((t) => t.id === activeTab);

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl overflow-hidden">
      {/* Tab bar */}
      <div
        className="relative flex border-b border-[#EAECE5] dark:border-[#1E2A26]"
        role="tablist"
      >
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(id)}
              className={`pressable flex-1 flex items-center justify-center gap-2 py-3.5 text-[13.5px] font-semibold tracking-tight relative ${
                isActive
                  ? "text-[#0A4D3C] dark:text-[#6EE7B7]"
                  : "text-[#55665F] dark:text-[#8CA097] hover:text-[#111815] dark:hover:text-[#E7ECE9]"
              }`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          );
        })}

        {/* Sliding active underline */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-1/2 px-6 pointer-events-none"
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
            transition: "transform 220ms var(--ease-in-out)",
          }}
        >
          <span className="block h-0.5 w-full bg-[#0A4D3C] dark:bg-[#22A67E] rounded-full" />
        </span>
      </div>

      {/* Panel */}
      <div key={activeTab} className="panel-enter">
        {activeTab === "add" ? <AddMoney /> : <WithdrawMoney />}
      </div>
    </div>
  );
}
