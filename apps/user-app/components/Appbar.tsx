"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { ArrowRight, LogOut } from "lucide-react";

interface AppbarProps {
  user?: {
    name?: string | null;
  };
  onSignin: () => void;
  onSignout: () => void;
  getProfile: () => void;
}

export const Appbar = ({ user, onSignin, onSignout, getProfile }: AppbarProps) => {
  const router = useRouter();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-[#F5F6F2]/95 dark:bg-[#0A0E0D]/95 backdrop-blur-sm border-b border-[#DCE2DC] dark:border-[#1E2A26]">
      {/* Brand mark */}
      <button
        type="button"
        className="pressable flex items-center gap-2.5 cursor-pointer group rounded-lg py-1 pr-2"
        onClick={() => router.push("/")}
      >
        <div className="w-8 h-8 rounded-lg bg-[#0A4D3C] dark:bg-[#22A67E] flex items-center justify-center flex-shrink-0 transition-colors duration-150 group-hover:bg-[#083D30] dark:group-hover:bg-[#1B8A68]">
          <span className="font-display text-white dark:text-[#052B22] text-[15px] font-bold leading-none">
            ₹
          </span>
        </div>
        <span className="font-display text-[19px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight leading-none">
          Money<span className="text-[#0E624D] dark:text-[#22A67E]">Txn</span>
        </span>
      </button>

      {/* Center anchor links when signed out */}
      {!user && (
        <nav className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#42524B] dark:text-[#9CB0A7]">
          <Link
            href="/#how-it-works"
            className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E] transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/#ledger-guarantees"
            className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E] transition-colors"
          >
            Ledger architecture
          </Link>
          <Link
            href="/#security-roadmap"
            className="hover:text-[#0A4D3C] dark:hover:text-[#22A67E] transition-colors"
          >
            Security
          </Link>
        </nav>
      )}

      {/* Right controls */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <ThemeToggle />

        {user ? (
          <div className="flex items-center gap-2.5">
            {user.name && (
              <button
                type="button"
                onClick={getProfile}
                aria-label="Open profile"
                className="pressable cursor-pointer rounded-full"
              >
                <div className="hidden sm:flex items-center gap-2 bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#24312D] hover:border-[#0E624D] dark:hover:border-[#22A67E] rounded-full px-3.5 py-1.5 transition-colors duration-150">
                  <div className="w-5 h-5 rounded-full bg-[#0A4D3C] dark:bg-[#22A67E] flex items-center justify-center text-white dark:text-[#052B22] text-[10px] font-bold flex-shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[13px] font-medium text-[#111815] dark:text-[#E7ECE9] tracking-tight">
                    {user.name}
                  </span>
                </div>
              </button>
            )}
            <button
              type="button"
              onClick={onSignout}
              className="pressable inline-flex items-center gap-1.5 text-[13px] font-medium text-[#42524B] dark:text-[#B4C4BC] hover:text-[#111815] dark:hover:text-white bg-[#FFFFFF] dark:bg-[#111816] border border-[#DCE2DC] dark:border-[#24312D] hover:border-[#98A59C] dark:hover:border-[#3A4E47] rounded-full px-3.5 py-1.5"
            >
              <LogOut size={13} />
              <span>Sign out</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/signup"
              className="hidden sm:inline-flex items-center text-[13.5px] font-medium text-[#111815] dark:text-[#E7ECE9] hover:text-[#0A4D3C] dark:hover:text-[#22A67E] px-3 py-1.5 transition-colors"
            >
              Open wallet
            </Link>
            <button
              type="button"
              onClick={onSignin}
              className="pressable inline-flex items-center gap-1.5 bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] text-white dark:text-[#052B22] text-[13.5px] font-semibold tracking-tight px-4 sm:px-5 py-2 rounded-full group"
            >
              <span>Sign in</span>
              <ArrowRight
                size={13}
                className="group-hover:translate-x-0.5 transition-transform duration-150"
              />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
