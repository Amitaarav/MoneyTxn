import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import { Providers } from "../provider";
import { AppbarClient } from "components/AppBarClient";
import { Toaster } from "sonner";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MoneyTxn — Instant INR Wallet & Atomic Ledger",
  description:
    "Phone-first INR peer-to-peer transfers, bank ramps, and paise-exact PostgreSQL ledger accounting built for India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#F5F6F2] text-[#111815] dark:bg-[#0A0E0D] dark:text-[#E7ECE9] overflow-x-hidden">
        <Providers>
          <div className="pt-16 min-w-screen min-h-screen">
            <AppbarClient />
            {children}
          </div>
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
