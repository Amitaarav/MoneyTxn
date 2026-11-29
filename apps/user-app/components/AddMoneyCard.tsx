"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, ShieldCheck, ChevronDown } from "lucide-react";
import { createOnRampTransaction } from "app/lib/actions/createOnRamptxn";
import { processMockWebhook } from "app/lib/actions/processWebhook";
import { toast } from "sonner";

const SUPPORTED_BANKS = [
  { name: "HDFC Bank", redirectUrl: "https://netbanking.hdfcbank.com" },
  { name: "Axis Bank", redirectUrl: "https://www.axisbank.com/" },
  { name: "Test Bank", redirectUrl: "TEST_MODE" },
];

const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

const inputClass =
  "w-full h-11 px-3.5 text-[14px] text-[#111815] dark:text-[#E7ECE9] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] placeholder:text-[#8A9B93] transition-colors duration-150";

export const AddMoney = () => {
  const [redirectUrl, setRedirectUrl] = useState(SUPPORTED_BANKS[0]?.redirectUrl ?? "");
  const [amount, setAmount] = useState("");
  const [provider, setProvider] = useState(SUPPORTED_BANKS[0]?.name ?? "");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddMoney = async () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      toast.error("Please enter a valid INR amount");
      return;
    }
    setIsProcessing(true);
    try {
      const result = await createOnRampTransaction(numAmount, provider);
      if (result.message && !result.token) {
        toast.error(result.message);
        return;
      }
      if (provider === "Test Bank") {
        toast.loading("Confirming bank transfer…");
        await new Promise((r) => setTimeout(r, 1000));
        if (result.token && result.userId) {
          await processMockWebhook(result.token, result.userId, (numAmount * 100).toString());
          toast.dismiss();
          toast.success("INR added to your wallet");
          window.location.reload();
        } else {
          toast.dismiss();
          toast.error("Unable to start this transfer. Please try again.");
        }
      } else {
        window.location.href = redirectUrl;
      }
    } catch {
      toast.error("Transaction failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="add-amount"
          className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
        >
          Amount (INR)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-[#55665F] dark:text-[#8CA097] pointer-events-none">
            ₹
          </span>
          <input
            id="add-amount"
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

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="add-bank"
          className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
        >
          Select bank
        </label>
        <div className="relative">
          <Building2
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
          />
          <select
            id="add-bank"
            value={provider}
            onChange={(e) => {
              const bank = SUPPORTED_BANKS.find((b) => b.name === e.target.value);
              setProvider(bank?.name ?? "");
              setRedirectUrl(bank?.redirectUrl ?? "");
            }}
            className={`${inputClass} pl-10 pr-9 appearance-none cursor-pointer`}
          >
            {SUPPORTED_BANKS.map((b) => (
              <option key={b.name} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
          />
        </div>

        {provider === "Test Bank" && (
          <p className="text-[12px] text-[#B45309] dark:text-[#FBBF24] bg-[#FEF3C7] dark:bg-[#2E2009] border border-[#FDE68A] dark:border-[#5C3D0E] rounded-lg px-3 py-2">
            Test mode — simulates an instant bank webhook callback.
          </p>
        )}
      </div>

      {Number(amount) > 0 && (
        <div className="panel-enter flex items-center justify-between bg-[#F5F6F2] dark:bg-[#0C1210] border border-[#DCE2DC] dark:border-[#1E2A26] rounded-xl px-4 py-3">
          <span className="text-[12.5px] text-[#55665F] dark:text-[#92A69E]">
            Adding to wallet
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

      <button
        type="button"
        onClick={handleAddMoney}
        disabled={isProcessing || !amount || Number(amount) <= 0}
        className="pressable w-full h-11 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-[#052B22] text-[14px] font-semibold rounded-xl flex items-center justify-center gap-2 group"
      >
        {isProcessing ? (
          <span>Processing…</span>
        ) : (
          <>
            <span>Add money</span>
            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
            />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#64766E] dark:text-[#8CA097]">
        <ShieldCheck size={12} className="text-[#0A4D3C] dark:text-[#22A67E]" />
        <span>Paise-exact OnRamp · HMAC webhook settlement</span>
      </div>
    </div>
  );
};
