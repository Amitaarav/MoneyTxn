"use client";

import { useState } from "react";
import { Send, Phone, ShieldCheck, AlertCircle } from "lucide-react";
import { p2pTransfer } from "app/lib/actions/p2pTransfer";
import { toast } from "sonner";

const QUICK_AMOUNTS = [100, 500, 1000, 2000];

const inputClass =
  "w-full h-11 px-3.5 text-[14px] text-[#111815] dark:text-[#E7ECE9] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] placeholder:text-[#8A9B93] transition-colors duration-150";

export function SendMoneyCard() {
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSend = async () => {
    if (!number || !amount || Number(amount) <= 0) {
      toast.error("Please enter a valid mobile number and amount");
      return;
    }
    setIsProcessing(true);
    try {
      const res = await p2pTransfer(number, Number(amount) * 100);
      if (res.message === "Transfer successful") {
        toast.success("INR transfer committed");
        setNumber("");
        setAmount("");
        window.location.reload();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Error while sending money. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="p2p-phone"
          className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
        >
          Recipient mobile number
        </label>
        <div className="relative">
          <Phone
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
          />
          <input
            id="p2p-phone"
            type="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className={`${inputClass} pl-10 tabular-nums`}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="p2p-amount"
          className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
        >
          Amount (INR)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-[#55665F] dark:text-[#8CA097] pointer-events-none">
            ₹
          </span>
          <input
            id="p2p-amount"
            type="number"
            min="1"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`${inputClass} pl-8 tabular-nums`}
          />
        </div>

        <div className="flex items-center gap-2 mt-1">
          {QUICK_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setAmount(String(amt))}
              className={`pressable flex-1 h-8 text-[12px] font-semibold rounded-lg border tabular-nums ${
                amount === String(amt)
                  ? "bg-[#0A4D3C] dark:bg-[#22A67E] border-[#0A4D3C] dark:border-[#22A67E] text-white dark:text-[#052B22]"
                  : "bg-[#F9FAF8] dark:bg-[#0C1210] border-[#D4DCD5] dark:border-[#24312D] text-[#42524B] dark:text-[#9CB0A7] hover:border-[#0A4D3C] dark:hover:border-[#22A67E]"
              }`}
            >
              ₹{amt >= 1000 ? `${amt / 1000}k` : amt}
            </button>
          ))}
        </div>
      </div>

      {number && Number(amount) > 0 && (
        <div className="panel-enter flex items-center justify-between bg-[#F5F6F2] dark:bg-[#0C1210] border border-[#DCE2DC] dark:border-[#1E2A26] rounded-xl px-4 py-3">
          <span className="text-[12.5px] text-[#55665F] dark:text-[#92A69E] tabular-nums">
            Sending to {number}
          </span>
          <span className="text-[16px] font-semibold text-[#111815] dark:text-[#E7ECE9] tabular-nums">
            ₹
            {Number(amount).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      )}

      <div className="flex items-start gap-2.5 bg-[#FEF3C7] dark:bg-[#2E2009] border border-[#FDE68A] dark:border-[#5C3D0E] rounded-xl px-4 py-3">
        <AlertCircle
          size={14}
          className="text-[#B45309] dark:text-[#FBBF24] flex-shrink-0 mt-0.5"
        />
        <p className="text-[12px] text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
          P2P transfers commit atomically and are{" "}
          <span className="font-semibold">instant and irreversible.</span> Verify the recipient&apos;s number before sending.
        </p>
      </div>

      <button
        type="button"
        onClick={handleSend}
        disabled={isProcessing || !number || !amount || Number(amount) <= 0}
        className="pressable w-full h-11 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-[#052B22] text-[14px] font-semibold rounded-xl flex items-center justify-center gap-2 group"
      >
        {isProcessing ? (
          <span>Committing transfer…</span>
        ) : (
          <>
            <span>Send INR</span>
            <Send
              size={14}
              className="group-hover:translate-x-0.5 transition-transform duration-150"
            />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#64766E] dark:text-[#8CA097]">
        <ShieldCheck size={12} className="text-[#0A4D3C] dark:text-[#22A67E]" />
        <span>Protected by PostgreSQL SELECT FOR UPDATE</span>
      </div>
    </div>
  );
}
