"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail, Smartphone, Globe, Download, ArrowUpRight, Coffee } from "lucide-react";
import { PanamLogo } from "./PanamLogo";
import { BuyCoffeeModal } from "./BuyCoffeeModal";

export function Footer() {
  const [coffeeOpen, setCoffeeOpen] = useState(false);

  return (
    <>
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#111111] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <PanamLogo />
            <p className="max-w-xs text-sm leading-relaxed text-[#9a9892]">
              A calm money manager for your accounts, your salary month and
              shared bills.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-medium text-[#111111] hover:bg-white transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Get it on Google Play
              </Link>
              <Link
                href="/app"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f3ee] hover:text-[#f97316] transition-colors"
              >
                Open the web app <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setCoffeeOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F0C446] px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-[#f5cf60] transition-colors cursor-pointer"
              >
                <Coffee className="h-3.5 w-3.5" /> Buy me a coffee
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#7a7872]">
              <span>Runs on</span>
              <span className="inline-flex items-center gap-1 text-[#d6d4ce]">
                <Smartphone className="h-3.5 w-3.5" /> Android 7+
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-[#d6d4ce]">
                <Globe className="h-3.5 w-3.5" /> any browser
              </span>
              <span>·</span>
              <span>iPhone soon</span>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h4 className="font-medium text-[#f5f3ee]">Product</h4>
              <ul className="mt-4 space-y-2.5 text-[#9a9892]">
                <li><Link href="/#adds-up" className="hover:text-white">Features</Link></li>
                <li><Link href="/#groups" className="hover:text-white">Shared expenses</Link></li>
                <li><Link href="/#web" className="hover:text-white">On the web</Link></li>
                <li><Link href="/#privacy" className="hover:text-white">Your data</Link></li>
                <li><Link href="/#faq" className="hover:text-white">FAQs</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[#f5f3ee]">Guides</h4>
              <ul className="mt-4 space-y-2.5 text-[#9a9892]">
                <li><Link href="/salary-day-budget" className="hover:text-white">Salary-day budgeting</Link></li>
                <li><Link href="/expense-tracker-india" className="hover:text-white">An expense tracker for India</Link></li>
                <li><Link href="/split-expenses-upi" className="hover:text-white">Split expenses with UPI</Link></li>
                <li><Link href="/offline-expense-tracker" className="hover:text-white">Offline expense tracking</Link></li>
                <li><Link href="/voice-expense-tracker" className="hover:text-white">Voice expense tracking</Link></li>
                <li><Link href="/panam-mcp" className="hover:text-white">Connect an AI assistant</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[#f5f3ee]">Compare</h4>
              <ul className="mt-4 space-y-2.5 text-[#9a9892]">
                <li><Link href="/panam-vs-money-manager" className="hover:text-white">Panam vs Money Manager</Link></li>
                <li><Link href="/panam-vs-splitwise" className="hover:text-white">Panam vs Splitwise</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[#f5f3ee]">Company</h4>
              <ul className="mt-4 space-y-2.5 text-[#9a9892]">
                <li><Link href="/#privacy" className="hover:text-white">How Panam was built</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
                <li><Link href="/delete-account" className="hover:text-white">Delete your account</Link></li>
                <li><a href="mailto:hello@panam.app" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <p className="text-xs text-[#7a7872]">
            © 2026 Panam. Built in India. Every rupee, yours and shared.
          </p>
          <div className="flex items-center gap-2">
            <a
              href="mailto:hello@panam.app"
              aria-label="Email Panam"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#9a9892] hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#9a9892] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Oversized subtle watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none mt-8 -mb-14 text-center font-bold tracking-tighter text-[22vw] leading-none text-white/[0.03]"
        >
          panam
        </div>
      </div>
    </footer>
    <BuyCoffeeModal open={coffeeOpen} onClose={() => setCoffeeOpen(false)} />
    </>
  );
}
