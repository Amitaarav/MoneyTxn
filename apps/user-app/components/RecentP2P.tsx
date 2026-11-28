"use client";

import { ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";

interface P2PTransfer {
  id: number | string;
  type: "sent" | "received";
  otherUser: string;
  amount: number;
  timestamp: Date;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export function RecentP2P({ transfers }: { transfers: P2PTransfer[] }) {
  if (!transfers.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center px-6">
        <div className="w-10 h-10 rounded-xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mb-3">
          <Clock size={16} className="text-[#55665F] dark:text-[#8CA097]" />
        </div>
        <p className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-1">
          No P2P transfers yet
        </p>
        <p className="text-[12.5px] text-[#64766E] dark:text-[#8CA097]">
          Send or receive INR by +91 mobile number to see activity here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
        <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
          Recent P2P activity
        </h2>
      </div>
      <div className="divide-y divide-[#EAECE5] dark:divide-[#1E2A26]">
        {transfers.map((t) => {
          const isSent = t.type === "sent";
          const Icon = isSent ? ArrowUpRight : ArrowDownLeft;

          return (
            <div
              key={t.id}
              className="flex items-center justify-between px-6 py-4 hover:bg-[#F9FAF8] dark:hover:bg-[#141D1A] transition-colors duration-150"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border flex-shrink-0 ${
                    isSent
                      ? "bg-[#F5F6F2] dark:bg-[#17211E] border-[#DCE2DC] dark:border-[#24312D] text-[#42524B] dark:text-[#9CB0A7]"
                      : "bg-[#EEF6F3] dark:bg-[#132B24] border-[#CBE4DA] dark:border-[#1E473A] text-[#0A4D3C] dark:text-[#6EE7B7]"
                  }`}
                >
                  <Icon size={15} />
                </div>

                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#0A4D3C] dark:bg-[#22A67E] flex items-center justify-center text-white dark:text-[#052B22] text-[10px] font-bold flex-shrink-0">
                    {getInitials(t.otherUser)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-medium text-[#111815] dark:text-[#E7ECE9] truncate">
                      {isSent ? `To ${t.otherUser}` : `From ${t.otherUser}`}
                    </p>
                    <p className="text-[12px] text-[#64766E] dark:text-[#8CA097] mt-0.5">
                      {new Date(t.timestamp).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p
                  className={`text-[14px] font-semibold tabular-nums ${
                    isSent
                      ? "text-[#111815] dark:text-[#E7ECE9]"
                      : "text-[#0A4D3C] dark:text-[#34D399]"
                  }`}
                >
                  {isSent ? "−" : "+"}₹
                  {(t.amount / 100).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p className="text-[11px] text-[#64766E] dark:text-[#8CA097] capitalize mt-0.5">
                  {t.type}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
