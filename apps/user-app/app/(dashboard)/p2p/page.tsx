import { SendMoneyCard } from "../../../components/SendMoneyCard";
import { RecentP2P } from "../../../components/RecentP2P";
import { getP2PTransfers } from "../../lib/actions/getP2PTransfers";
import { Zap, ShieldCheck } from "lucide-react";

export default async function P2PPage() {
  const transfers = await getP2PTransfers();

  return (
    <div className="max-w-5xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight leading-tight">
          P2P Transfers
        </h1>
        <p className="mt-1 text-[14px] text-[#55665F] dark:text-[#92A69E]">
          Send INR directly to any registered +91 mobile number with instant settlement.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 flex flex-col gap-4">
          <SendMoneyCard />

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-4 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#EEF6F3] dark:bg-[#132B24] flex items-center justify-center">
                <Zap size={15} className="text-[#0A4D3C] dark:text-[#6EE7B7]" />
              </div>
              <h2 className="text-[13px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Instant delivery
              </h2>
              <p className="text-[12px] text-[#55665F] dark:text-[#92A69E] leading-relaxed">
                Both sender and recipient balances update together in real time.
              </p>
            </div>

            <div className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-4 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center">
                <ShieldCheck
                  size={15}
                  className="text-[#0A4D3C] dark:text-[#22A67E]"
                />
              </div>
              <h2 className="text-[13px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Double-spend protected
              </h2>
              <p className="text-[12px] text-[#55665F] dark:text-[#92A69E] leading-relaxed">
                Every transfer is verified to prevent duplicate or conflicting debits.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-7 border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] overflow-hidden">
          <RecentP2P transfers={transfers} />
        </div>
      </div>
    </div>
  );
}
