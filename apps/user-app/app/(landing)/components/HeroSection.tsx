"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Lock, Send, Landmark } from "lucide-react";

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount);

export function HeroSection() {
  const [mode, setMode] = useState<"p2p" | "onramp">("p2p");
  const [amount, setAmount] = useState<number>(2500);
  const [simState, setSimState] = useState<"idle" | "processing" | "success">("idle");

  const runSimulation = () => {
    setSimState("processing");
    setTimeout(() => {
      setSimState("success");
    }, 650);
  };

  return (
    <section className="relative bg-[#F5F6F2] dark:bg-[#0A0E0D] border-b border-[#DCE2DC] dark:border-[#1E2A26] overflow-hidden">
      {/* Subtle ledger rule background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45 dark:opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,77,60,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,77,60,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Persuade copy & primary action */}
          <div className="lg:col-span-7 space-y-6">
            <h1
              className="hero-stagger font-display font-semibold text-[#111815] dark:text-[#E7ECE9] text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.04] tracking-[-0.03em] text-balance"
              style={{ animationDelay: "0ms" }}
            >
              Move INR with{" "}
              <span className="text-[#0A4D3C] dark:text-[#22A67E]">
                ledger certainty.
              </span>
            </h1>

            <p
              className="hero-stagger text-[16px] sm:text-[18px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed max-w-[60ch]"
              style={{ animationDelay: "70ms" }}
            >
              A phone-first Indian Rupee wallet built for instant peer-to-peer transfers, verified bank ramps, and zero-ambiguity settlement. Every rupee is stored in paise and moved inside atomic PostgreSQL transactions.
            </p>

            <div
              className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2"
              style={{ animationDelay: "130ms" }}
            >
              <Link
                href="/signup"
                className="pressable inline-flex items-center gap-2 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] text-white dark:text-[#052B22] text-[15px] font-semibold px-6 py-3.5 rounded-full group"
              >
                <span>Open INR wallet</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform duration-150"
                />
              </Link>

              <Link
                href="/signin"
                className="pressable inline-flex items-center gap-2 bg-[#FFFFFF] dark:bg-[#111816] border border-[#CBD4CC] dark:border-[#263530] hover:border-[#0A4D3C] dark:hover:border-[#22A67E] text-[#111815] dark:text-[#E7ECE9] text-[15px] font-medium px-6 py-3.5 rounded-full"
              >
                <span>Sign in</span>
              </Link>
            </div>

            <div
              className="hero-stagger pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#55665F] dark:text-[#8CA097]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Lock size={13} className="text-[#0A4D3C] dark:text-[#22A67E]" />
                <span>Row-level PostgreSQL locks</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <CheckCircle2 size={13} className="text-[#0A4D3C] dark:text-[#22A67E]" />
                <span>Paise-exact integer accounting (₹1 = 100p)</span>
              </span>
            </div>
          </div>

          {/* Right column: Working INR Settlement Simulator */}
          <div
            className="lg:col-span-5 hero-stagger"
            style={{ animationDelay: "120ms" }}
          >
            <div className="bg-[#FFFFFF] dark:bg-[#111816] border border-[#D4DCD5] dark:border-[#202D29] rounded-2xl p-6 shadow-[0_14px_40px_rgba(10,45,35,0.08)] dark:shadow-none">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
                <div>
                  <div className="text-[14px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                    Live Settlement Preview
                  </div>
                  <div className="text-[12px] text-[#64766E] dark:text-[#8CA097]">
                    Interactive simulation of MoneyTxn state flow
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7] border border-[#CBE4DA] dark:border-[#1E473A]">
                  INR · ₹
                </span>
              </div>

              {/* Mode switch */}
              <div className="grid grid-cols-2 gap-2 mt-4 p-1 rounded-xl bg-[#EAECE5] dark:bg-[#0C1210]">
                <button
                  type="button"
                  onClick={() => {
                    setMode("p2p");
                    setSimState("idle");
                  }}
                  className={`pressable flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-medium ${
                    mode === "p2p"
                      ? "bg-[#FFFFFF] dark:bg-[#17211E] text-[#111815] dark:text-[#E7ECE9] shadow-sm"
                      : "text-[#55665F] dark:text-[#8CA097]"
                  }`}
                >
                  <Send size={13} />
                  <span>P2P Send</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("onramp");
                    setSimState("idle");
                  }}
                  className={`pressable flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-medium ${
                    mode === "onramp"
                      ? "bg-[#FFFFFF] dark:bg-[#17211E] text-[#111815] dark:text-[#E7ECE9] shadow-sm"
                      : "text-[#55665F] dark:text-[#8CA097]"
                  }`}
                >
                  <Landmark size={13} />
                  <span>Bank OnRamp</span>
                </button>
              </div>

              {/* Target & Amount */}
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#55665F] dark:text-[#8CA097]">
                    {mode === "p2p" ? "Recipient mobile" : "Source bank rail"}
                  </span>
                  <span className="font-medium text-[#111815] dark:text-[#E7ECE9] tabular-nums">
                    {mode === "p2p" ? "+91 98201 44190" : "HDFC NetBanking"}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-[13px] text-[#55665F] dark:text-[#8CA097]">
                      Amount (INR)
                    </span>
                    <span className="font-display text-[32px] font-semibold text-[#111815] dark:text-[#E7ECE9] tabular-nums tracking-tight">
                      ₹{formatINR(amount)}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_AMOUNTS.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setAmount(val);
                          setSimState("idle");
                        }}
                        className={`pressable py-2 rounded-lg text-[12.5px] font-medium tabular-nums border ${
                          amount === val
                            ? "bg-[#EEF6F3] dark:bg-[#132B24] border-[#0A4D3C] dark:border-[#22A67E] text-[#0A4D3C] dark:text-[#6EE7B7]"
                            : "bg-[#F9FAF8] dark:bg-[#0C1210] border-[#DCE2DC] dark:border-[#24312D] text-[#42524B] dark:text-[#9FB2AA]"
                        }`}
                      >
                        ₹{formatINR(val)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ledger state readout */}
                <div className="rounded-xl bg-[#F5F6F2] dark:bg-[#0C1210] border border-[#E2E7E2] dark:border-[#1E2A26] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#55665F] dark:text-[#8CA097]">
                      Stored integer unit
                    </span>
                    <span className="font-mono text-[#111815] dark:text-[#E7ECE9] tabular-nums">
                      {formatINR(amount * 100)} paise
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#55665F] dark:text-[#8CA097]">
                      Ledger status
                    </span>
                    {simState === "idle" && (
                      <span className="font-medium text-[#42524B] dark:text-[#9FB2AA]">
                        Ready to commit
                      </span>
                    )}
                    {simState === "processing" && (
                      <span className="panel-enter inline-flex items-center gap-1.5 font-medium text-[#B45309] dark:text-[#FBBF24]">
                        <Clock size={12} />
                        Processing (Locking row)
                      </span>
                    )}
                    {simState === "success" && (
                      <span className="panel-enter inline-flex items-center gap-1.5 font-semibold text-[#0A4D3C] dark:text-[#34D399]">
                        <CheckCircle2 size={12} />
                        Success · Atomic Commit
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={runSimulation}
                  disabled={simState === "processing"}
                  className="pressable w-full h-11 rounded-xl bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] text-white dark:text-[#052B22] text-[14px] font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {simState === "processing"
                    ? "Acquiring PostgreSQL lock…"
                    : simState === "success"
                      ? "Run another simulation"
                      : `Simulate ₹${formatINR(amount)} ${mode === "p2p" ? "transfer" : "deposit"}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
