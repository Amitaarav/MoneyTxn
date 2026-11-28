import Link from "next/link";
import { Wallet, Lock, ArrowUpRight } from "lucide-react";

const formatINR = (paise: number) =>
  (paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const BalanceCard = ({
  amount,
  locked,
}: {
  amount: number;
  locked: number;
}) => {
  const total = formatINR(amount + locked);
  const available = formatINR(amount);
  const lockedAmt = formatINR(locked);
  const pct = amount + locked > 0 ? Math.round((amount / (amount + locked)) * 100) : 0;

  return (
    <div className="bg-[#0A3D30] dark:bg-[#0E241E] border border-[#125242] dark:border-[#1B3D32] rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#22A67E] flex items-center justify-center">
            <Wallet size={15} className="text-[#052B22]" />
          </div>
          <p className="text-[13px] font-medium text-[#B7D7CC]">INR Wallet Balance</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#6EE7B7] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
          Active
        </span>
      </div>

      <div className="text-[34px] font-semibold text-white leading-none tracking-tight mb-1 tabular-nums">
        ₹{total}
      </div>
      <p className="text-[12px] text-[#9CC7B8] mb-5">Total portfolio (Available + Locked)</p>

      <div className="mb-1.5">
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#34D399] rounded-full transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <p className="text-[11.5px] text-[#B7D7CC] mb-5 tabular-nums">
        {pct}% immediately available
      </p>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] flex-shrink-0" />
            <span className="text-[13px] text-[#D7EDE4]">Available</span>
          </div>
          <span className="text-[13.5px] font-semibold text-white tabular-nums">
            ₹{available}
          </span>
        </div>

        <div className="flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Lock size={12} className="text-[#FBBF24] flex-shrink-0" />
            <span className="text-[13px] text-[#D7EDE4]">Locked</span>
          </div>
          <span className="text-[13.5px] font-semibold text-[#FDE68A] tabular-nums">
            ₹{lockedAmt}
          </span>
        </div>
      </div>

      <Link
        href="/transfer"
        className="pressable mt-4 w-full h-10 bg-[#22A67E] hover:bg-[#1B8A68] text-[#052B22] text-[13.5px] font-semibold rounded-xl flex items-center justify-center gap-1.5 group"
      >
        <span>Add funds</span>
        <ArrowUpRight
          size={14}
          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
        />
      </Link>
    </div>
  );
};
