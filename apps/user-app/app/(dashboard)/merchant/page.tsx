"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Store, Send, ShieldCheck } from "lucide-react";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3000";

const inputClass =
  "w-full h-11 px-3.5 text-[14px] text-[#111815] dark:text-[#E7ECE9] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] placeholder:text-[#8A9B93] transition-colors duration-150";

export default function MerchantTransferCard() {
  const [merchantId, setMerchantId] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchantId || !amount || Number(amount) <= 0) {
      toast.error("Please provide a valid Merchant ID and INR amount.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/user/transfer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ merchantId, amount }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Merchant transfer successful");
        setMerchantId("");
        setAmount("");
      } else {
        toast.error(data.message || "Transfer failed");
      }
    } catch (error) {
      console.error("Transfer error:", error);
      toast.error("Unable to reach merchant endpoint. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight leading-tight">
          Merchant Payment
        </h1>
        <p className="mt-1 text-[14px] text-[#55665F] dark:text-[#92A69E]">
          Settle an INR payment directly to a registered MoneyTxn merchant ID.
        </p>
      </div>

      <form
        onSubmit={handleTransfer}
        className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="merchantId"
            className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
          >
            Merchant ID
          </label>
          <div className="relative">
            <Store
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
            <input
              id="merchantId"
              type="text"
              placeholder="e.g. mrc_948102"
              value={merchantId}
              onChange={(e) => setMerchantId(e.target.value)}
              required
              className={`${inputClass} pl-10 font-mono`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="merchant-amount"
            className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
          >
            Amount (INR)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-[#55665F] dark:text-[#8CA097] pointer-events-none">
              ₹
            </span>
            <input
              id="merchant-amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value === "" ? "" : Number(e.target.value))
              }
              min="1"
              required
              className={`${inputClass} pl-8 tabular-nums`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !merchantId || !amount || Number(amount) <= 0}
          className="pressable w-full h-11 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-[#052B22] text-[14px] font-semibold rounded-xl flex items-center justify-center gap-2"
        >
          {loading ? (
            <span>Sending…</span>
          ) : (
            <>
              <span>Pay merchant</span>
              <Send size={14} />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#64766E] dark:text-[#8CA097]">
          <ShieldCheck size={12} className="text-[#0A4D3C] dark:text-[#22A67E]" />
          <span>Direct INR merchant settlement</span>
        </div>
      </form>
    </div>
  );
}
