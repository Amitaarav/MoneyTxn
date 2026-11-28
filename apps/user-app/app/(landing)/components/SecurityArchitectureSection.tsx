import { Lock, ShieldAlert, KeyRound, Activity } from "lucide-react";

const currentAssumptions = [
  {
    title: "Integer Paise Storage",
    detail:
      "All monetary columns store integer paise (₹1 = 100p) in PostgreSQL, avoiding floating-point precision errors.",
  },
  {
    title: "Webhook Replay & Signature Guard",
    detail:
      "Bank settlement callbacks require a valid shared secret and an idempotent token check so duplicate webhooks cannot double-credit.",
  },
  {
    title: "Upfront OffRamp Balance Lock",
    detail:
      "Withdrawals move funds from available balance to locked balance immediately, preventing race conditions while the bank settles.",
  },
];

const plannedHardening = [
  {
    icon: KeyRound,
    title: "Passkey / WebAuthn Step-Up",
    detail: "Biometric confirmation for high-value P2P sends and OffRamp payouts.",
    tag: "Planned",
  },
  {
    icon: Activity,
    title: "Per-Account Velocity & Anomaly Limits",
    detail: "Configurable daily INR caps and burst detection before row locks acquire.",
    tag: "Planned",
  },
  {
    icon: ShieldAlert,
    title: "Automated Stale-Ramp Sweeper",
    detail: "Scheduled reconciliation job to resolve or reverse Processing ramps past bank SLA.",
    tag: "Planned",
  },
  {
    icon: Lock,
    title: "UPI-Style VPA Aliasing",
    detail: "Human-readable handle resolution alongside +91 phone-first routing.",
    tag: "Roadmap",
  },
];

export function SecurityArchitectureSection() {
  return (
    <section
      id="security-roadmap"
      className="bg-[#F5F6F2] dark:bg-[#0A0E0D] py-16 sm:py-24 border-b border-[#DCE2DC] dark:border-[#1E2A26]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-[1.12] tracking-tight">
            Security assumptions &amp; transfer roadmap
          </h2>
          <p className="mt-3 text-[15.5px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
            Clear separation between what MoneyTxn enforces in production today and the security hardening queued next.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Current guarantees */}
          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              <h3 className="font-display text-[19px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Enforced Today
              </h3>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7]">
                Active
              </span>
            </div>

            <div className="space-y-5">
              {currentAssumptions.map((item) => (
                <div key={item.title} className="space-y-1">
                  <div className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                    {item.title}
                  </div>
                  <p className="text-[13.5px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming hardening */}
          <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              <h3 className="font-display text-[19px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Next Security Milestones
              </h3>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24]">
                Roadmap
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {plannedHardening.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#F5F6F2] dark:bg-[#0C1210] border border-[#E2E7E2] dark:border-[#1E2A26] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={16} className="text-[#0A4D3C] dark:text-[#22A67E]" />
                      <span className="font-mono text-[10.5px] text-[#55665F] dark:text-[#8CA097]">
                        {item.tag}
                      </span>
                    </div>
                    <div className="text-[14px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                      {item.title}
                    </div>
                    <p className="text-[13px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
