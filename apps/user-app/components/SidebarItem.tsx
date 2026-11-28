"use client";

import { usePathname, useRouter } from "next/navigation";
import React from "react";

interface SidebarItemProps {
  href: string;
  title: string;
  icon: React.ReactNode;
  onNavigate?: () => void;
}

export const SidebarItem = ({ href, title, icon, onNavigate }: SidebarItemProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const isSelected = pathname === href;

  return (
    <button
      type="button"
      onClick={() => {
        router.push(href);
        onNavigate?.();
      }}
      className={`pressable w-full text-left px-3.5 py-2.5 rounded-xl cursor-pointer flex items-center gap-3 group ${
        isSelected
          ? "bg-[#0A4D3C] dark:bg-[#22A67E] text-white dark:text-[#052B22] font-semibold"
          : "text-[#42524B] hover:text-[#111815] hover:bg-[#DFE4DC] dark:text-[#9CB0A7] dark:hover:text-[#E7ECE9] dark:hover:bg-[#17211E]"
      }`}
    >
      <div
        className={`flex-shrink-0 w-5 h-5 flex items-center justify-center transition-colors duration-150 ${
          isSelected
            ? "text-white dark:text-[#052B22]"
            : "text-[#55665F] group-hover:text-[#111815] dark:text-[#7E948B] dark:group-hover:text-[#E7ECE9]"
        }`}
      >
        {icon}
      </div>

      <span className="text-[13.5px] tracking-tight">{title}</span>

      {isSelected && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/80 dark:bg-[#052B22]/75 flex-shrink-0" />
      )}
    </button>
  );
};
