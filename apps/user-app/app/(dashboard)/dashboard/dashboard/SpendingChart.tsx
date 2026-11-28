"use client";

import { TrendingDown } from "lucide-react";

interface SpendingChartProps {
  stats: {
    category: string;
    amount: number;
    percentage: number;
    color: string;
  }[];
}

const colorMap: Record<string, string> = {
  "bg-blue-500": "#0E624D",
  "bg-emerald-500": "#22A67E",
  "bg-amber-500": "#D97706",
  "bg-rose-500": "#DC2626",
  "bg-violet-500": "#4F46E5",
  "bg-sky-500": "#0284C7",
  "bg-orange-500": "#EA580C",
};

function DonutChart({ data }: { data: SpendingChartProps["stats"] }) {
  const size = 116;
  const r = 42;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="flex-shrink-0">
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        className="stroke-[#EAECE5] dark:stroke-[#1E2A26]"
        strokeWidth="11"
      />
      {data.map((item, i) => {
        const dash = (item.percentage / 100) * circumference;
        const gap = circumference - dash;
        const el = (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={colorMap[item.color] ?? "#0E624D"}
            strokeWidth="11"
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
          />
        );
        offset += dash;
        return el;
      })}
    </svg>
  );
}

export default function SpendingChart({ stats }: SpendingChartProps) {
  const data = stats ?? [];
  const totalSpent = data.reduce((acc, item) => acc + item.amount, 0);

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center px-6">
        <div className="w-10 h-10 rounded-xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mb-3">
          <TrendingDown size={16} className="text-[#55665F] dark:text-[#8CA097]" />
        </div>
        <p className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-1">
          No spending data yet
        </p>
        <p className="text-[12.5px] text-[#64766E] dark:text-[#8CA097]">
          Your monthly INR breakdown will appear after your first outgoing transfer.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex items-center gap-6">
        <DonutChart data={data} />
        <div className="flex flex-col gap-1 min-w-0">
          <span className="text-[12.5px] font-medium text-[#55665F] dark:text-[#92A69E]">
            Total outflow
          </span>
          <p className="text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-none tracking-tight tabular-nums">
            ₹
            {(totalSpent / 100).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          <p className="text-[12px] text-[#64766E] dark:text-[#8CA097]">This month</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {data.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: colorMap[item.color] ?? "#0E624D" }}
                />
                <span className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]">
                  {item.category}
                </span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <span className="text-[13px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                  ₹
                  {(item.amount / 100).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <span className="text-[11.5px] text-[#64766E] dark:text-[#8CA097] w-9 text-right">
                  {item.percentage}%
                </span>
              </div>
            </div>
            <div className="w-full h-1.5 bg-[#EAECE5] dark:bg-[#1E2A26] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: colorMap[item.color] ?? "#0E624D",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
