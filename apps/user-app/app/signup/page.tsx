"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createAccount } from "../lib/actions/createAccount";
import { ArrowRight, User, Phone, Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "", password: "" });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await createAccount(formData.name, formData.phone, formData.password);
      if (res.error) {
        setError(res.error);
      } else {
        toast.success("Wallet created! Sign in with your mobile number.");
        router.push("/signin");
      }
    } catch {
      setError("Unable to create account right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-10 pr-4 h-11 text-[14px] text-[#111815] dark:text-[#E7ECE9] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] placeholder:text-[#8A9B93] transition-colors duration-150";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F5F6F2] dark:bg-[#0A0E0D] flex">
      {/* Left panel: Sovereign Mint identity */}
      <div className="hidden lg:flex flex-col justify-between w-[440px] flex-shrink-0 bg-[#0A3D30] dark:bg-[#081F19] p-12 relative overflow-hidden border-r border-[#125242] dark:border-[#14332A]">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#22A67E] flex items-center justify-center">
            <span className="font-display text-[#052B22] text-[15px] font-bold leading-none">
              ₹
            </span>
          </div>
          <span className="font-display text-[19px] font-semibold text-white tracking-tight">
            Money<span className="text-[#6EE7B7]">Txn</span>
          </span>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="font-display text-[34px] font-semibold text-white leading-[1.1] tracking-tight">
            Open your phone-first INR ledger in 30 seconds.
          </h2>
          <p className="text-[14.5px] text-[#B7D7CC] leading-relaxed">
            Built for everyday Indian transfers — add bank funds, pay friends by mobile number, and withdraw without hidden charges.
          </p>

          <div className="pt-2 space-y-3 border-t border-white/10">
            {[
              "Instant wallet provisioning with ₹0 setup fee",
              "Instant P2P transfers by +91 mobile number",
              "Complete history across bank deposits, withdrawals & P2P transfers",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-[13px] text-[#D7EDE4]">
                <CheckCircle2 size={15} className="text-[#6EE7B7] mt-0.5 flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[12px] text-[#9CC7B8]">
          <ShieldCheck size={14} className="text-[#6EE7B7]" />
          <span>Protected balances · Exact paisa-level accuracy</span>
        </div>
      </div>

      {/* Right panel: Sign-up form */}
      <div className="flex-1 flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[400px] bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-7 sm:p-9 shadow-[0_8px_30px_rgba(10,45,35,0.06)] dark:shadow-none">
          <div className="mb-7">
            <h1 className="font-display text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-tight tracking-tight">
              Create your INR wallet
            </h1>
            <p className="mt-1.5 text-[13.5px] text-[#55665F] dark:text-[#92A69E]">
              Register with your name and Indian mobile number.
            </p>
          </div>

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="signup-name"
                className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
              >
                Full name
              </label>
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
                />
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="signup-phone"
                className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
              >
                Mobile number
              </label>
              <div className="relative">
                <Phone
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
                />
                <input
                  id="signup-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="signup-password"
                className="text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1]"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
                />
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={6}
                  className={inputClass}
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="panel-enter flex items-center gap-2.5 bg-[#FEF2F2] dark:bg-[#2C1215] border border-[#FECACA] dark:border-[#5C2328] text-[#B91C1C] dark:text-[#FCA5A5] text-[13px] rounded-xl px-3.5 py-2.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="pressable mt-1 w-full inline-flex items-center justify-center gap-2 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-[#052B22] text-[14px] font-semibold tracking-tight h-11 rounded-xl group"
            >
              {loading ? (
                <span>Creating wallet…</span>
              ) : (
                <>
                  <span>Create INR wallet</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform duration-150"
                  />
                </>
              )}
            </button>

            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px bg-[#E5EAE6] dark:bg-[#202D29]" />
              <span className="text-[12px] text-[#7A8C84]">or</span>
              <div className="flex-1 h-px bg-[#E5EAE6] dark:bg-[#202D29]" />
            </div>

            <p className="text-center text-[13.5px] text-[#55665F] dark:text-[#92A69E]">
              Already have a wallet?{" "}
              <Link
                href="/signin"
                className="text-[#0A4D3C] dark:text-[#22A67E] hover:underline font-semibold"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
