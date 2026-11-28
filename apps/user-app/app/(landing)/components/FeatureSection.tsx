import { ShieldCheck, Database, Webhook, GitCommitHorizontal } from "lucide-react";

const specs = [
  {
    icon: Database,
    title: "Paise-Exact Integer Accounting",
    detail:
      "Every wallet balance, P2P transfer, and bank ramp is stored as an integer in paise (₹1 = 100 paise), eliminating IEEE-754 floating-point rounding drift.",
    primitive: "Int (paise)",
  },
  {
    icon: ShieldCheck,
    title: "Row-Level Atomic P2P Locks",
    detail:
      "Peer-to-peer transfers acquire PostgreSQL SELECT ... FOR UPDATE locks inside a single ACID transaction so concurrent sends can never double-spend.",
    primitive: "SELECT FOR UPDATE",
  },
  {
    icon: Webhook,
    title: "HMAC-Verified Bank Callbacks",
    detail:
      "OnRamp deposits and OffRamp payouts settle through an Express webhook handler that validates bank tokens and idempotency keys before mutating balances.",
    primitive: "bank-webhook-handler",
  },
  {
    icon: GitCommitHorizontal,
    title: "Explicit Four-State Lifecycle",
    detail:
      "Transactions never vanish into vague pending limbo. Every ramp carries an explicit Processing, Success, Failure, or Reversed state in the ledger.",
    primitive: "RampStatus Enum",
  },
];

export function FeatureSection() {
  return (
    <section
      id="ledger-guarantees"
      className="bg-[#0A3D30] dark:bg-[#0B221B] text-white py-16 sm:py-24 border-b border-[#125242] dark:border-[#14332A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left thesis */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-tight text-white">
              Engineered like a bank ledger, not a cosmetic wrapper.
            </h2>
            <p className="text-[15.5px] text-[#B7D7CC] leading-relaxed max-w-[46ch]">
              In Indian digital payments, trust is won when a ₹500 transfer or ₹50,000 bank withdrawal behaves predictably under load. MoneyTxn enforces correctness at the database layer.
            </p>
          </div>

          {/* Right specification ledger */}
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {specs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={17} className="text-[#6EE7B7]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-[16px] font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="text-[14px] text-[#C5E0D7] leading-relaxed max-w-[54ch]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11.5px] text-[#6EE7B7] bg-white/[0.07] border border-white/10 px-2.5 py-1 rounded-md self-start whitespace-nowrap">
                    {item.primitive}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
