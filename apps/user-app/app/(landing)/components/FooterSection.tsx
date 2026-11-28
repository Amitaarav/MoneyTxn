import Link from "next/link";

export function FooterSection() {
  return (
    <footer className="bg-[#F5F6F2] dark:bg-[#0A0E0D] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#DCE2DC] dark:border-[#1E2A26]">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#0A4D3C] dark:bg-[#22A67E] flex items-center justify-center">
                <span className="font-display text-white dark:text-[#052B22] text-[14px] font-bold leading-none">
                  ₹
                </span>
              </div>
              <span className="font-display text-[17px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight">
                Money<span className="text-[#0E624D] dark:text-[#22A67E]">Txn</span>
              </span>
            </div>
            <p className="text-[13px] text-[#55665F] dark:text-[#8CA097] leading-relaxed">
              Phone-first INR digital wallet, bank ramp callbacks, and atomic PostgreSQL ledger accounting.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13px]">
            <div className="space-y-2">
              <div className="font-semibold text-[#111815] dark:text-[#E7ECE9]">Wallet</div>
              <ul className="space-y-1.5 text-[#55665F] dark:text-[#8CA097]">
                <li>
                  <Link href="/dashboard" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/transfer" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Add &amp; Withdraw
                  </Link>
                </li>
                <li>
                  <Link href="/p2p" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    P2P Send
                  </Link>
                </li>
                <li>
                  <Link href="/transaction" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Transactions
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-semibold text-[#111815] dark:text-[#E7ECE9]">Account</div>
              <ul className="space-y-1.5 text-[#55665F] dark:text-[#8CA097]">
                <li>
                  <Link href="/signin" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Open INR wallet
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-semibold text-[#111815] dark:text-[#E7ECE9]">Architecture</div>
              <ul className="space-y-1.5 text-[#55665F] dark:text-[#8CA097]">
                <li>
                  <a href="#how-it-works" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Settlement flow
                  </a>
                </li>
                <li>
                  <a href="#ledger-guarantees" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Ledger guarantees
                  </a>
                </li>
                <li>
                  <a href="#security-roadmap" className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E]">
                    Security roadmap
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#64766E] dark:text-[#7D9188]">
          <span>MoneyTxn · Built by Amit Kumar Gupta</span>
          <span className="font-mono text-[11.5px]">INR (₹) · Paise-Exact PostgreSQL Ledger</span>
        </div>
      </div>
    </footer>
  );
}
