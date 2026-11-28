import Link from "next/link";
import { ArrowRight } from "lucide-react";

const scenarios = [
  {
    role: "Independent Designer · Bengaluru",
    flow: "Client milestone deposit → Instant P2P split",
    detail:
      "Receive ₹25,000 via HDFC OnRamp, track settlement from Processing to Success, and pay collaborators by +91 number in one click.",
  },
  {
    role: "D2C Supplier · Surat & Jaipur",
    flow: "Wallet float → Scheduled OffRamp payout",
    detail:
      "Hold working INR balance with clear locked-vs-available visibility before withdrawing to a linked bank account.",
  },
  {
    role: "Everyday Household · Pune & Delhi",
    flow: "Monthly allowance & shared bills",
    detail:
      "Send ₹1,500 or ₹5,000 across cities with an auditable ledger of every rupee sent, received, or reversed.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-[#FFFFFF] dark:bg-[#111816] py-16 sm:py-24 border-b border-[#DCE2DC] dark:border-[#1E2A26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-[1.12] tracking-tight">
              Designed for how India actually moves money
            </h2>
            <p className="mt-3 text-[15.5px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
              Representative workflows supported by MoneyTxn&apos;s current wallet, bank ramp, and P2P transfer engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scenarios.map((s) => (
              <div
                key={s.role}
                className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 bg-[#F9FAF8] dark:bg-[#0C1210] space-y-3"
              >
                <div className="text-[12.5px] font-semibold text-[#0A4D3C] dark:text-[#6EE7B7]">
                  {s.role}
                </div>
                <h3 className="font-display text-[18px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                  {s.flow}
                </h3>
                <p className="text-[13.5px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom conversion band */}
        <div className="rounded-2xl bg-[#0A3D30] dark:bg-[#0E241E] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#125242] dark:border-[#1B3D32]">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-display text-[26px] sm:text-[32px] font-semibold text-white leading-tight tracking-tight">
              Ready to test an atomic INR wallet?
            </h3>
            <p className="text-[14.5px] text-[#B7D7CC] leading-relaxed">
              Create an account with your mobile number, fund your wallet via OnRamp, and inspect every transaction state in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/signup"
              className="pressable inline-flex items-center gap-2 bg-[#22A67E] hover:bg-[#1B8A68] text-[#052B22] text-[14.5px] font-semibold px-6 py-3.5 rounded-full"
            >
              <span>Open INR wallet</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/signin"
              className="pressable inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-[14.5px] font-medium px-5 py-3.5 rounded-full"
            >
              <span>Sign in</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
