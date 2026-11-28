import { getUserProfile } from "../../lib/actions/getUserProfile";
import { User, ShieldCheck, CreditCard, Fingerprint } from "lucide-react";
import { BalanceCard } from "../../../components/BalanceCard";
import Link from "next/link";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[12px] font-medium text-[#55665F] dark:text-[#8CA097]">
        {label}
      </span>
      <span className="text-[14.5px] font-semibold text-[#111815] dark:text-[#E7ECE9] tabular-nums">
        {value}
      </span>
    </div>
  );
}

const securityItems = [
  { icon: ShieldCheck, title: "Password hashing (bcrypt)", status: "Active" },
  { icon: CreditCard, title: "Paise-exact ledger lock", status: "Active" },
  { icon: Fingerprint, title: "WebAuthn / Passkey step-up", status: "Planned" },
];

export default async function ProfilePage() {
  const profile = await getUserProfile();

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mx-auto">
            <User size={20} className="text-[#55665F] dark:text-[#8CA097]" />
          </div>
          <h2 className="font-display text-[20px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
            Session expired
          </h2>
          <p className="text-[14px] text-[#55665F] dark:text-[#92A69E]">
            Please sign in again to view your MoneyTxn profile.
          </p>
          <Link
            href="/signin"
            className="pressable inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0A4D3C] dark:bg-[#22A67E] text-white dark:text-[#052B22] text-[13.5px] font-semibold"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const initials = profile.name
    ? profile.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <div className="max-w-5xl flex flex-col gap-6">
      {/* Header card */}
      <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] overflow-hidden">
        <div className="bg-[#0A3D30] dark:bg-[#0E241E] h-20 border-b border-[#125242] dark:border-[#1B3D32]" />

        <div className="px-6 sm:px-8 pb-6 relative">
          <div className="relative inline-block -mt-9 mb-3">
            <div className="w-18 h-18 w-[72px] h-[72px] rounded-2xl bg-[#22A67E] flex items-center justify-center text-[#052B22] text-[22px] font-display font-bold border-4 border-[#FFFFFF] dark:border-[#111816]">
              {initials}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display text-[24px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight">
                {profile.name}
              </h1>
              <p className="text-[13.5px] text-[#55665F] dark:text-[#92A69E] tabular-nums">
                {profile.number}
              </p>
            </div>
            <span className="self-start sm:self-auto inline-flex items-center gap-1.5 bg-[#EEF6F3] dark:bg-[#132B24] border border-[#CBE4DA] dark:border-[#1E473A] text-[#0A4D3C] dark:text-[#6EE7B7] text-[12px] font-semibold rounded-full px-3 py-1">
              <ShieldCheck size={13} />
              Active INR Wallet
            </span>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] p-6">
            <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-5 pb-3 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              Account identity
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InfoRow label="Full name" value={profile.name} />
              <InfoRow label="Mobile number" value={profile.number} />
              <InfoRow label="Email contact" value={profile.email} />
              <InfoRow
                label="Recovery mobile"
                value={`+91 ••••••${profile.number.slice(-2)}`}
              />
            </div>
          </div>

          <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
              <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
                Security posture
              </h2>
            </div>
            <div className="divide-y divide-[#EAECE5] dark:divide-[#1E2A26]">
              {securityItems.map(({ icon: Icon, title, status }) => {
                const isActive = status === "Active";
                return (
                  <div
                    key={title}
                    className="flex items-center justify-between px-6 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F6F2] dark:bg-[#17211E] flex items-center justify-center">
                        <Icon
                          size={15}
                          className="text-[#0A4D3C] dark:text-[#22A67E]"
                        />
                      </div>
                      <span className="text-[13.5px] font-medium text-[#111815] dark:text-[#E7ECE9]">
                        {title}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold rounded-full px-2.5 py-0.5 border ${
                        isActive
                          ? "bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7] border-[#CBE4DA] dark:border-[#1E473A]"
                          : "bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24] border-[#FDE68A] dark:border-[#5C3D0E]"
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <BalanceCard amount={profile.balance} locked={profile.locked} />
        </div>
      </div>
    </div>
  );
}
