import { Landmark, Send, History } from "lucide-react";

const steps = [
  {
    step: "1",
    icon: Landmark,
    title: "Add INR from your bank",
    description:
      "Initiate an OnRamp deposit from HDFC or Axis. MoneyTxn creates a Processing ledger entry with a unique token and credits your wallet once the bank webhook confirms settlement.",
    stateTag: "Processing → Success",
  },
  {
    step: "2",
    icon: Send,
    title: "Pay any +91 mobile number",
    description:
      "Send INR directly to another registered user by phone number. Both sender debit and receiver credit commit together inside one atomic PostgreSQL transaction.",
    stateTag: "Atomic P2P Commit",
  },
  {
    step: "3",
    icon: History,
    title: "Withdraw or audit anytime",
    description:
      "Move funds back to your bank via OffRamp—amount is locked upfront while the bank processes payout, and every rupee remains traceable in your ledger history.",
    stateTag: "Locked → Settled / Reversed",
  },
];

export function HowItWorkSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#FFFFFF] dark:bg-[#111816] py-16 sm:py-24 border-b border-[#DCE2DC] dark:border-[#1E2A26]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold text-[#111815] dark:text-[#E7ECE9] leading-[1.12] tracking-tight">
            How every rupee moves through MoneyTxn
          </h2>
          <p className="mt-3 text-[15.5px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
            Three straightforward stages from bank deposit to instant P2P transfer and auditable payout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-[#F5F6F2] dark:bg-[#0C1210] border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#0A4D3C] dark:bg-[#22A67E] text-white dark:text-[#052B22] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono text-[12px] font-semibold text-[#55665F] dark:text-[#8CA097]">
                      Step {item.step} of 3
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-[20px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#42524B] dark:text-[#9FB2AA] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E7E2] dark:border-[#1E2A26]">
                  <span className="font-mono text-[11.5px] text-[#0A4D3C] dark:text-[#6EE7B7]">
                    {item.stateTag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
