"use client";

import { useState, useMemo } from "react";
import {
  Download,
  Plus,
  Search,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  SlidersHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Transaction {
  id: number | string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: Date;
  status: string;
}

interface TransactionsPageProps {
  transactions: Transaction[];
}

const selectClass =
  "h-10 pl-3 pr-8 text-[13px] text-[#24322C] dark:text-[#CBD6D1] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] transition-colors duration-150 appearance-none cursor-pointer";

export default function TransactionsPage({
  transactions = [],
}: TransactionsPageProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [dateRange, setDateRange] = useState<"all" | "today" | "week" | "month">("all");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === "all" || t.type === filterType;
      const matchesCategory = filterCategory === "all" || t.category === filterCategory;
      const tDate = new Date(t.date);
      const now = new Date();
      let matchesDate = true;
      if (dateRange === "today") {
        matchesDate = tDate.toDateString() === now.toDateString();
      } else if (dateRange === "week") {
        const d = new Date();
        d.setDate(now.getDate() - 7);
        matchesDate = tDate >= d;
      } else if (dateRange === "month") {
        const d = new Date();
        d.setMonth(now.getMonth() - 1);
        matchesDate = tDate >= d;
      }
      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });
  }, [transactions, searchTerm, filterType, filterCategory, dateRange]);

  const exportToCSV = () => {
    const headers = ["ID", "Type", "Category", "Description", "Amount (INR)", "Date", "Status"];
    const rows = filteredTransactions.map((t) => [
      t.id,
      t.type,
      t.category,
      t.description,
      (t.amount / 100).toFixed(2),
      new Date(t.date).toISOString(),
      t.status,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `moneytxn_ledger_${new Date().toISOString().split("T")[0]}.csv`;
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterType("all");
    setFilterCategory("all");
    setDateRange("all");
  };

  return (
    <div className="max-w-5xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] font-semibold text-[#111815] dark:text-[#E7ECE9] tracking-tight leading-tight">
            Ledger History
          </h1>
          <p className="mt-1 text-[14px] text-[#55665F] dark:text-[#92A69E]">
            Inspect all INR credits, debits, and bank ramp settlement states.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={exportToCSV}
            className="pressable inline-flex items-center gap-2 h-10 px-4 text-[13px] font-medium text-[#24322C] dark:text-[#CBD6D1] bg-[#FFFFFF] dark:bg-[#111816] border border-[#D4DCD5] dark:border-[#24312D] hover:border-[#0A4D3C] dark:hover:border-[#22A67E] rounded-xl"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => router.push("/transfer")}
            className="pressable inline-flex items-center gap-2 h-10 px-4 text-[13px] font-semibold text-white dark:text-[#052B22] bg-[#0A4D3C] hover:bg-[#083D30] dark:bg-[#22A67E] dark:hover:bg-[#1B8A68] rounded-xl"
          >
            <Plus size={14} />
            <span>Add Money</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] p-4">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by description or category…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-4 text-[13px] text-[#111815] dark:text-[#E7ECE9] bg-[#F9FAF8] dark:bg-[#0C1210] border border-[#D4DCD5] dark:border-[#263530] rounded-xl focus:outline-none focus:border-[#0A4D3C] dark:focus:border-[#22A67E] placeholder:text-[#8A9B93]"
            />
          </div>

          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={selectClass}
              aria-label="Filter by transaction type"
            >
              <option value="all">All types</option>
              <option value="income">Credits</option>
              <option value="expense">Debits</option>
            </select>
            <SlidersHorizontal
              size={12}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
          </div>

          <div className="relative">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className={selectClass}
              aria-label="Filter by category"
            >
              <option value="all">All categories</option>
              <option value="Wallet Load">Wallet Load</option>
              <option value="Transfer">P2P Transfer</option>
            </select>
            <SlidersHorizontal
              size={12}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
          </div>

          <div className="relative">
            <Calendar
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as typeof dateRange)}
              className={`${selectClass} pl-8`}
              aria-label="Filter by date range"
            >
              <option value="all">All time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
            </select>
            <SlidersHorizontal
              size={12}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Ledger table */}
      <div className="border border-[#DCE2DC] dark:border-[#202D29] rounded-2xl bg-[#FFFFFF] dark:bg-[#111816] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAECE5] dark:border-[#1E2A26]">
          <h2 className="text-[15px] font-semibold text-[#111815] dark:text-[#E7ECE9]">
            All entries
          </h2>
          <span className="font-mono text-[12px] bg-[#F5F6F2] dark:bg-[#17211E] border border-[#DCE2DC] dark:border-[#24312D] text-[#55665F] dark:text-[#92A69E] rounded-full px-3 py-0.5 tabular-nums">
            {filteredTransactions.length} result{filteredTransactions.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="divide-y divide-[#EAECE5] dark:divide-[#1E2A26]">
          {filteredTransactions.map((t) => {
            const isIncome = t.type === "income";
            const Icon = isIncome ? ArrowUpRight : ArrowDownRight;

            const statusStyle =
              t.status === "Success"
                ? "bg-[#EEF6F3] dark:bg-[#132B24] text-[#0A4D3C] dark:text-[#6EE7B7] border-[#CBE4DA] dark:border-[#1E473A]"
                : t.status === "Processing"
                  ? "bg-[#FEF3C7] dark:bg-[#2E2009] text-[#B45309] dark:text-[#FBBF24] border-[#FDE68A] dark:border-[#5C3D0E]"
                  : "bg-[#FEF2F2] dark:bg-[#2C1215] text-[#B91C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#5C2328]";

            return (
              <div
                key={t.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#F9FAF8] dark:hover:bg-[#141D1A] transition-colors duration-150"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                      isIncome
                        ? "bg-[#EEF6F3] dark:bg-[#132B24] border-[#CBE4DA] dark:border-[#1E473A] text-[#0A4D3C] dark:text-[#6EE7B7]"
                        : "bg-[#F5F6F2] dark:bg-[#17211E] border-[#DCE2DC] dark:border-[#24312D] text-[#42524B] dark:text-[#9CB0A7]"
                    }`}
                  >
                    <Icon size={15} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-[#111815] dark:text-[#E7ECE9] truncate">
                      {t.description}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 text-[12px] text-[#64766E] dark:text-[#8CA097]">
                      <span>{t.category}</span>
                      <span className="opacity-40">·</span>
                      <span>
                        {new Date(t.date).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 flex-shrink-0">
                  <span
                    className={`hidden sm:inline-flex text-[11px] font-semibold border rounded-full px-2.5 py-0.5 ${statusStyle}`}
                  >
                    {t.status}
                  </span>

                  <div className="text-right min-w-[96px]">
                    <p
                      className={`text-[14.5px] font-semibold tabular-nums ${
                        isIncome
                          ? "text-[#0A4D3C] dark:text-[#34D399]"
                          : "text-[#111815] dark:text-[#E7ECE9]"
                      }`}
                    >
                      {isIncome ? "+" : "−"}₹
                      {(Math.abs(t.amount) / 100).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="w-11 h-11 rounded-xl bg-[#EAECE5] dark:bg-[#17211E] flex items-center justify-center mb-3.5">
              <Search size={17} className="text-[#55665F] dark:text-[#8CA097]" />
            </div>
            <h3 className="text-[16px] font-semibold text-[#111815] dark:text-[#E7ECE9] mb-1">
              No matching transactions
            </h3>
            <p className="text-[13.5px] text-[#64766E] dark:text-[#8CA097] max-w-[280px] leading-relaxed mb-4">
              Adjust your search query or filters to inspect other ledger entries.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="pressable text-[13px] font-semibold text-[#0A4D3C] dark:text-[#22A67E] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
