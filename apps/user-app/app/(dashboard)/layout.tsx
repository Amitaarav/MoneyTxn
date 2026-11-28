"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SidebarItem } from "components/SidebarItem";

const navItems = [
  { href: "/dashboard", icon: <HomeIcon />, title: "Home" },
  { href: "/transfer", icon: <TransferIcon />, title: "Transfer" },
  { href: "/transaction", icon: <TransactionIcon />, title: "Transactions" },
  { href: "/p2p", icon: <P2PTransferIcon />, title: "P2P Send" },
  { href: "/merchant", icon: <MerchantIcon />, title: "Merchant" },
  { href: "/profile", icon: <ProfileIcon />, title: "Profile" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col md:flex-row bg-[#F5F6F2] dark:bg-[#0A0E0D]">
      {/* Mobile sub-bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#EAECE5] dark:bg-[#111816] border-b border-[#DCE2DC] dark:border-[#1E2A26]">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="pressable inline-flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium text-[#111815] dark:text-[#E7ECE9] bg-[#FFFFFF] dark:bg-[#17211E] border border-[#D4DCD5] dark:border-[#24312D]"
        >
          <Menu size={16} />
          <span>Menu</span>
        </button>
        <span className="font-mono text-[11.5px] text-[#55665F] dark:text-[#8CA097]">
          INR Wallet
        </span>
      </div>

      {/* Mobile slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`drawer-backdrop fixed inset-0 bg-[#0A0E0D]/45 backdrop-blur-[2px] ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`drawer-panel fixed top-0 bottom-0 left-0 w-72 bg-[#EAECE5] dark:bg-[#111816] border-r border-[#DCE2DC] dark:border-[#1E2A26] p-4 pt-5 flex flex-col gap-4 shadow-xl ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-2 pb-3 border-b border-[#D4DCD5] dark:border-[#1E2A26]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#0A4D3C] dark:bg-[#22A67E] flex items-center justify-center">
                <span className="font-display text-white dark:text-[#052B22] text-[13px] font-bold leading-none">
                  ₹
                </span>
              </div>
              <span className="font-display text-[17px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight">
                Money<span className="text-[#0E624D] dark:text-[#22A67E]">Txn</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="pressable w-8 h-8 rounded-lg flex items-center justify-center text-[#55665F] hover:text-[#111815] hover:bg-black/5 dark:text-[#92A69E] dark:hover:text-white dark:hover:bg-white/[0.06]"
            >
              <X size={16} />
            </button>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <SidebarItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                title={item.title}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </nav>
        </aside>
      </div>

      {/* Desktop rail + main */}
      <div className="flex flex-1">
        <aside className="w-64 lg:w-72 bg-[#EAECE5] dark:bg-[#111816] border-r border-[#DCE2DC] dark:border-[#1E2A26] hidden md:flex flex-col justify-between pt-6 pb-6 px-4">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <SidebarItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                title={item.title}
              />
            ))}
          </nav>

          <div className="px-3 pt-4 border-t border-[#D4DCD5] dark:border-[#1E2A26] text-[11.5px] text-[#55665F] dark:text-[#8CA097] space-y-1">
            <div className="font-semibold text-[#24322C] dark:text-[#CBD6D1]">
              INR Ledger (Paise-Exact)
            </div>
            <div>Atomic PostgreSQL settlement</div>
          </div>
        </aside>
        <main className="flex-1 p-4 sm:p-7 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

// ---------- ICONS ----------
function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4.5 h-4.5">
      <path d="M8.543 2.232a.75.75 0 0 0-1.085 0l-5.25 5.5A.75.75 0 0 0 2.75 9H4v4a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 1 1 2 0v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V9h1.25a.75.75 0 0 0 .543-1.268l-5.25-5.5Z" />
    </svg>
  );
}

function TransferIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} className="w-4.5 h-4.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
    </svg>
  );
}

function TransactionIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} className="w-4.5 h-4.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

function P2PTransferIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4.5 h-4.5">
      <path fillRule="evenodd" clipRule="evenodd" d="M9.808 4.057a.75.75 0 0 1 .92-.527l3.116.849a.75.75 0 0 1 .528.915l-.823 3.121a.75.75 0 0 1-1.45-.382l.337-1.281a23.484 23.484 0 0 0-3.609 3.056.75.75 0 0 1-1.07.01L6 8.06l-3.72 3.72a.75.75 0 1 1-1.06-1.061l4.25-4.25a.75.75 0 0 1 1.06 0l1.756 1.755a25.015 25.015 0 0 1 3.508-2.85l-1.46-.398a.75.75 0 0 1-.526-.92Z" />
    </svg>
  );
}

function MerchantIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M7 12h10" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} className="w-4.5 h-4.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  );
}
