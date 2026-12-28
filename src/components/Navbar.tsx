"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Coffee,
  Menu,
  X,
  ArrowUpRight,
  Smartphone,
  Globe,
  Sparkles,
} from "lucide-react";
import { PanamLogo } from "./PanamLogo";
import { usePanam } from "@/lib/store";

const FEATURE_LINKS = [
  { label: "It adds up", href: "/#adds-up", desc: "Every daily rupee in one timeline" },
  { label: "Add in seconds", href: "/#add-entry", desc: "Built-in calculator & Indian brands" },
  { label: "Say it (Hinglish)", href: "/#say-it", desc: "Voice or batch-type multiple bills" },
  { label: "Phone & Web sync", href: "/#web", desc: "Offline first on phone, synced to web" },
  { label: "Salary-day month", href: "/#salary-month", desc: "Cycles anchored to your payday" },
  { label: "Groups & UPI settle", href: "/#groups", desc: "Split trips and pay via UPI QR" },
  { label: "AI Assistants (MCP)", href: "/#assistants", desc: "Claude, ChatGPT, Gemini & Grok" },
  { label: "Recurring bills", href: "/#recurring", desc: "Subscriptions & rent on a calendar" },
  { label: "Savings goals", href: "/#goals", desc: "Monthly targets adjusted for payday" },
  { label: "Private & ad-free", href: "/#privacy", desc: "Zero ads, zero data selling" },
];

const COMPARE_LINKS = [
  { label: "Panam vs Money Manager", href: "/panam-vs-money-manager" },
  { label: "Panam vs Splitwise", href: "/panam-vs-splitwise" },
];

const RESOURCE_LINKS = [
  { label: "Salary-day budgeting", href: "/salary-day-budget" },
  { label: "An expense tracker for India", href: "/expense-tracker-india" },
  { label: "Split expenses with UPI", href: "/split-expenses-upi" },
  { label: "Offline expense tracking", href: "/offline-expense-tracker" },
  { label: "Voice expense tracking", href: "/voice-expense-tracker" },
  { label: "Connect an AI assistant", href: "/panam-mcp" },
  { label: "Your data & privacy", href: "/privacy" },
  { label: "Questions and answers", href: "/#faq" },
];

export function Navbar() {
  const { state } = usePanam();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coffeeOpen, setCoffeeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "pt-2.5 px-3 sm:px-6" : ""
        }`}
      >
        <div
          className={`mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? "rounded-full border border-white/12 bg-[#141416]/85 backdrop-blur-2xl shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
              : "border-b border-white/[0.06] bg-[#0d0d0e]/85 backdrop-blur-xl"
          }`}
        >
          {/* Left Logo */}
          <div className="flex items-center gap-8">
            <PanamLogo />
          </div>

          {/* Center Nav */}
          <nav className="hidden lg:flex items-center gap-1 text-[13.5px] text-[#b4b2ac]">
            {/* Features dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "features" ? null : "features")}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 hover:text-[#f5f3ee] hover:bg-white/[0.05] transition-colors"
              >
                Features <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </button>
              {openMenu === "features" && (
                <div className="absolute left-0 top-full mt-2 w-[420px] rounded-2xl border border-white/10 bg-[#181818] p-3 shadow-2xl grid grid-cols-2 gap-1">
                  {FEATURE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="rounded-xl px-3 py-2 hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-[#f5f3ee]">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-[#8b8984] line-clamp-1">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-2 mt-1 border-t border-white/[0.08] pt-2">
                    <Link
                      href="/app"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between rounded-xl bg-white/[0.05] px-3 py-2 text-[13px] font-medium text-[#f5f3ee] hover:bg-white/[0.1]"
                    >
                      <span>Open the web app</span>
                      <ArrowUpRight className="h-4 w-4 text-[#f97316]" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Compare dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "compare" ? null : "compare")}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 hover:text-[#f5f3ee] hover:bg-white/[0.05] transition-colors"
              >
                Compare <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </button>
              {openMenu === "compare" && (
                <div className="absolute left-0 top-full mt-2 w-60 rounded-2xl border border-white/10 bg-[#181818] p-2 shadow-2xl">
                  {COMPARE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-xl px-3 py-2.5 text-[13px] text-[#f5f3ee] hover:bg-white/[0.06]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#web"
              className="rounded-full px-3.5 py-1.5 hover:text-[#f5f3ee] hover:bg-white/[0.05] transition-colors"
            >
              On the web
            </Link>

            {/* Resources dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 hover:text-[#f5f3ee] hover:bg-white/[0.05] transition-colors"
              >
                Resources <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </button>
              {openMenu === "resources" && (
                <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-white/10 bg-[#181818] p-2 shadow-2xl">
                  {RESOURCE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-xl px-3 py-2 text-[13px] text-[#f5f3ee] hover:bg-white/[0.06]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href={state.profile.isAuthenticated ? "/app" : "/login"}
              className="hidden sm:inline-flex rounded-full px-3 py-1.5 text-[13px] text-[#d6d4ce] hover:text-white transition-colors"
            >
              {state.profile.isAuthenticated ? "Open app" : "Log in"}
            </Link>

            <button
              type="button"
              onClick={() => setCoffeeOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F0C446] px-3.5 py-1.5 text-[13px] font-medium text-[#111111] hover:bg-[#f5cf60] transition-colors cursor-pointer"
            >
              <Coffee className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Buy me a coffee</span>
              <span className="sm:hidden">Coffee</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "get" ? null : "get")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#f5f3ee] px-3.5 py-1.5 text-[13px] font-medium text-[#111111] hover:bg-white transition-colors cursor-pointer"
              >
                Get Panam <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {openMenu === "get" && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-[#181818] p-2 shadow-2xl">
                  <Link
                    href="/app"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] text-[#f5f3ee] hover:bg-white/[0.06]"
                  >
                    <Sparkles className="h-4 w-4 text-[#f97316]" />
                    <div>
                      <div className="font-medium">Open Web App</div>
                      <div className="text-[11px] text-[#8b8984]">Instant interactive ledger</div>
                    </div>
                  </Link>
                  <Link
                    href="/download"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] text-[#f5f3ee] hover:bg-white/[0.06]"
                  >
                    <Smartphone className="h-4 w-4 text-[#22c55e]" />
                    <div>
                      <div className="font-medium">Android</div>
                      <div className="text-[11px] text-[#8b8984]">Google Play & APK</div>
                    </div>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] text-[#f5f3ee] hover:bg-white/[0.06]"
                  >
                    <Globe className="h-4 w-4 text-[#60a5fa]" />
                    <div>
                      <div className="font-medium">Web account</div>
                      <div className="text-[11px] text-[#8b8984]">Create free account</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#f5f3ee]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/[0.08] bg-[#141414] px-4 py-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/app"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#f97316] px-3 py-2.5 text-center text-sm font-medium text-[#111111]"
              >
                Open Web App
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-white/15 px-3 py-2.5 text-center text-sm text-[#f5f3ee]"
              >
                Log in
              </Link>
            </div>
            <div className="space-y-1 text-sm">
              <div className="px-2 py-1 text-xs uppercase tracking-wider text-[#7a7872]">
                Compare & Guides
              </div>
              {[...COMPARE_LINKS, ...RESOURCE_LINKS.slice(0, 6)].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-2 text-[#d6d4ce] hover:bg-white/5"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Buy me a coffee modal */}
      {coffeeOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setCoffeeOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#181818] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F0C446]/15 px-3 py-1 text-xs font-medium text-[#F0C446]">
                <Coffee className="h-3.5 w-3.5" />
                Support Panam
              </div>
              <button
                type="button"
                onClick={() => setCoffeeOpen(false)}
                className="rounded-full p-1.5 text-[#9a9892] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="mt-4 font-serif-display text-3xl text-[#f5f3ee]">
              Keep Panam calm and ad-free.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9a9892]">
              Panam has no ads, no trackers, and no paywalled bill splits. Every
              chai or filter coffee helps keep sync servers running during early access.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                { label: "Filter coffee", amt: "₹99" },
                { label: "Masala chai ×5", amt: "₹199" },
                { label: "Biryani treat", amt: "₹499" },
              ].map((tier) => (
                <Link
                  key={tier.label}
                  href="/app"
                  onClick={() => setCoffeeOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center hover:border-[#F0C446]/50 hover:bg-[#F0C446]/10 transition-colors"
                >
                  <div className="text-lg font-semibold text-[#F0C446]">{tier.amt}</div>
                  <div className="mt-0.5 text-[11px] text-[#9a9892]">{tier.label}</div>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setCoffeeOpen(false)}
                className="rounded-full bg-[#f5f3ee] px-5 py-2 text-xs font-medium text-[#111111] hover:bg-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
