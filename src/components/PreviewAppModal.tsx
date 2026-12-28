"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Home,
  Receipt,
  Plus,
  Mic,
  Users,
  BarChart3,
  Settings,
  EyeOff,
  Check,
  Wifi,
  TrendingUp,
  Calendar,
  Search,
  Delete,
} from "lucide-react";
import { CategoryIcon } from "./CategoryIcon";
import { OrangeCatMascot } from "./Stickers";

const SCREENS = [
  { id: 1, title: "Your month" },
  { id: 2, title: "Add an entry" },
  { id: 3, title: "Say it" },
  { id: 4, title: "Review entries" },
  { id: 5, title: "Spending" },
  { id: 6, title: "Split a bill" },
  { id: 7, title: "Settle up" },
  { id: 8, title: "Recurring payments" },
  { id: 9, title: "Savings goals" },
];

export function PreviewAppModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [wifiPaid, setWifiPaid] = useState(false);
  const [calcValue, setCalcValue] = useState("486");
  const [recurringMode, setRecurringMode] = useState<"month" | "year">("month");

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setStep((s) => Math.min(SCREENS.length - 1, s + 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#090909]/92 backdrop-blur-md p-4"
      onClick={onClose}
    >
      {/* Header bar */}
      <div
        className="w-full max-w-lg flex items-center justify-between mb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-[#f5f3ee]">
            {SCREENS[step].title}
          </span>
          <span className="text-xs text-[#8b8984] tabular-nums">
            {step + 1} / {SCREENS.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/app"
            onClick={onClose}
            className="rounded-full bg-[#f97316] px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#fb923c]"
          >
            Try live web app →
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#f5f3ee] hover:bg-white/15 cursor-pointer"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Phone frame */}
      <div
        className="relative w-[310px] sm:w-[330px] h-[630px] rounded-[46px] border-[4px] border-[#333333] bg-[#0e0e0e] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Status bar + Dynamic Island */}
        <div className="flex items-center justify-between px-4 pt-1 pb-2 text-[11px] font-semibold text-[#f5f3ee]">
          <span>9:41</span>
          <div className="h-5 w-24 rounded-full bg-black border border-white/10" />
          <div className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-sm bg-[#f5f3ee]" />
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 overflow-y-auto px-2 pb-16 text-[#f5f3ee]">
          {step === 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#9a9892]">
                <span className="inline-flex items-center gap-1.5">
                  Balance <strong className="text-[#f5f3ee] tabular-nums">₹1,56,125</strong> &rsaquo;
                  <EyeOff className="h-3.5 w-3.5 ml-1" />
                </span>
                <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center">
                  <Settings className="h-3.5 w-3.5" />
                </span>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs text-[#9a9892]">
                  <span>Spent in October ⌄</span>
                  <span className="flex gap-2">&lsaquo; &rsaquo;</span>
                </div>
                <div className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                  {wifiPaid ? "₹38,684" : "₹37,885"}
                </div>
                <div className="text-[11px] text-[#8b8984]">
                  ₹2,115 less than this point last month
                </div>
              </div>

              {/* Daily bar chart */}
              <div>
                <div className="flex items-end gap-1 h-20 pt-2">
                  {[8, 12, 6, 10, 6, 8, 8, 14, 72, 10, 12, 14, 65, 10, 6, 5, 5, 5, 5, 5, 5, 5].map(
                    (h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-full ${
                          i === 13
                            ? "bg-[#f97316]"
                            : i < 13
                            ? "bg-[#f5f3ee]"
                            : "bg-white/15"
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] text-[#7a7872]">
                  <span>25 Oct</span>
                  <span>1</span>
                  <span>8</span>
                  <span>15</span>
                  <span>24 Nov</span>
                </div>
              </div>

              {/* Money in / Left */}
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06] space-y-3">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-[#8b8984]">Money in</div>
                    <div className="mt-0.5 text-sm font-semibold tabular-nums">₹92,312</div>
                  </div>
                  <div>
                    <div className="text-[#8b8984]">Left for 15 days</div>
                    <div className="mt-0.5 text-sm font-semibold tabular-nums">₹54,427</div>
                  </div>
                </div>

                {/* Interactive prompt card */}
                <button
                  type="button"
                  onClick={() => setWifiPaid(!wifiPaid)}
                  className="w-full flex items-center justify-between rounded-xl bg-[#f5f3ee] p-2.5 text-left text-[#111111] cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 rounded-lg bg-[#2563EB] text-white inline-flex items-center justify-center">
                      <Wifi className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold">
                        {wifiPaid ? "Marked Wi-Fi paid ✓" : "Did you pay Wi-Fi?"}
                      </div>
                      <div className="text-[10px] text-[#555]">₹799, due today</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold">&rsaquo;</span>
                </button>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="h-7 w-7 rounded-lg bg-white/10 inline-flex items-center justify-center">
                        <TrendingUp className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <div className="font-medium">Index fund SIP</div>
                        <div className="text-[10px] text-[#8b8984]">Due Thu, 12 Nov</div>
                      </div>
                    </div>
                    <span className="tabular-nums">₹25,000</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <CategoryIcon iconName="Tv" brand="Netflix" size="sm" />
                      <div>
                        <div className="font-medium">Netflix</div>
                        <div className="text-[10px] text-[#8b8984]">Due Sun, 15 Nov</div>
                      </div>
                    </div>
                    <span className="tabular-nums">₹649</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center text-xs">✕</span>
                <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[11px]">
                  <span className="rounded-full bg-[#f5f3ee] px-3 py-1 font-medium text-[#111111]">Expense</span>
                  <span className="px-3 py-1 text-[#9a9892]">Income</span>
                  <span className="px-3 py-1 text-[#9a9892]">Transfer</span>
                </div>
                <span className="w-7" />
              </div>

              <div className="py-2 text-center">
                <div className="text-4xl font-bold tracking-tight tabular-nums">
                  ₹{calcValue || "0"}
                  <span className="inline-block w-0.5 h-8 bg-[#f97316] ml-0.5 align-middle" />
                </div>
                <div className="mt-1 text-xs text-[#8b8984]">Food, Zomato ⌄</div>
              </div>

              <div className="rounded-xl bg-white/[0.07] px-3 py-2 text-center text-xs text-[#d6d4ce]">
                Biryani night
              </div>

              <div className="rounded-2xl bg-[#181818] p-2.5 border border-white/[0.06] space-y-2.5">
                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] text-[#9a9892]">
                  <div className="flex flex-col items-center gap-1">
                    <CategoryIcon iconName="UtensilsCrossed" brand="Zomato" size="sm" />
                    <span className="text-[#f5f3ee]">Zomato</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <CategoryIcon iconName="Coffee" color="#F97316" size="sm" />
                    <span>Food</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <CategoryIcon iconName="ShoppingCart" color="#22C55E" size="sm" />
                    <span>Groceries</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <CategoryIcon iconName="ShoppingBag" color="#EC4899" size="sm" />
                    <span>Shopping</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <CategoryIcon iconName="Receipt" color="#9CA3AF" size="sm" />
                    <span>All</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <div className="rounded-full bg-white/[0.08] py-1.5 text-center">🏛 Everyday</div>
                  <div className="rounded-full bg-white/[0.08] py-1.5 text-center">📅 Today</div>
                </div>

                <div className="grid grid-cols-4 gap-1.5 text-sm font-medium">
                  {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ".", "0", "⌫", "+"].map(
                    (k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          if (k === "⌫") setCalcValue((v) => v.slice(0, -1));
                          else if (/^\d$/.test(k) && calcValue.length < 7)
                            setCalcValue((v) => (v === "0" ? k : v + k));
                        }}
                        className="h-9 rounded-xl bg-white/[0.07] hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      >
                        {k === "⌫" ? <Delete className="h-3.5 w-3.5" /> : k}
                      </button>
                    )
                  )}
                </div>

                <div className="rounded-full bg-[#f5f3ee] py-2.5 text-center text-xs font-semibold text-[#111111]">
                  Save ₹{calcValue || "0"}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center justify-between h-full py-6 text-center">
              <div className="text-xs text-[#9a9892]">Say it · English or Hinglish</div>
              <div className="space-y-4">
                <div className="relative mx-auto h-24 w-24 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-[#f97316]/30 animate-pulse-ring" />
                  <span className="relative h-16 w-16 rounded-full bg-[#f97316] text-[#111111] inline-flex items-center justify-center">
                    <Mic className="h-7 w-7" />
                  </span>
                </div>
                <p className="font-serif-display text-2xl text-[#f5f3ee]">
                  “Dinner 840, auto 120”
                </p>
                <p className="text-xs text-[#8b8984] px-4">
                  Parsed on your device. No audio is ever stored or sent to ad networks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-full bg-[#f5f3ee] px-5 py-2 text-xs font-semibold text-[#111111] cursor-pointer"
              >
                Review 2 entries →
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col justify-between h-full pb-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center">✕</span>
                  <span className="font-medium">Review entries</span>
                  <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center">↻</span>
                </div>
                <div>
                  <div className="text-[11px] text-[#8b8984]">What you said</div>
                  <div className="mt-0.5 text-lg font-medium">Dinner 840, auto 120</div>
                </div>
                <div className="rounded-2xl bg-[#181818] p-3.5 border border-white/[0.06] space-y-3">
                  <div>
                    <div className="text-sm font-semibold">Found 2 entries</div>
                    <div className="text-[11px] text-[#8b8984]">Cash</div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-xs">
                    <div className="flex items-center gap-2.5">
                      <CategoryIcon iconName="Coffee" color="#F97316" size="sm" />
                      <div>
                        <div className="font-medium">Dinner</div>
                        <div className="text-[10px] text-[#8b8984]">Food, Today</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums font-medium">₹840</span>
                      <span className="h-4 w-4 rounded-full bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-xs">
                    <div className="flex items-center gap-2.5">
                      <CategoryIcon iconName="Car" color="#22C55E" size="sm" />
                      <div>
                        <div className="font-medium">Auto</div>
                        <div className="text-[10px] text-[#8b8984]">Transport, Today</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums font-medium">₹120</span>
                      <span className="h-4 w-4 rounded-full bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-lg font-bold tabular-nums">₹960</div>
                  <div className="text-[10px] text-[#8b8984]">2 expenses</div>
                </div>
                <span className="rounded-full bg-[#f97316] px-5 py-2 text-xs font-semibold text-[#111111]">
                  Save ✓
                </span>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#9a9892]">
                <span>Spent by 10 November ⌄</span>
                <span>&lsaquo; &rsaquo;</span>
              </div>
              <div>
                <div className="text-3xl font-bold tabular-nums">₹37,885</div>
                <div className="text-[11px] text-[#8b8984]">₹2,115 less than by 11 October</div>
              </div>
              {/* SVG Cumulative Line Chart */}
              <svg viewBox="0 0 260 80" className="w-full h-20">
                <path
                  d="M5 72 L40 66 L75 62 L90 35 L110 28 L135 20 L170 15 L210 12 L255 10"
                  fill="none"
                  stroke="#666"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />
                <path
                  d="M5 74 L40 69 L75 65 L90 39 L115 32 L135 23"
                  fill="none"
                  stroke="#f5f3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="135" cy="23" r="4" fill="#f97316" />
              </svg>
              <div className="flex items-center justify-between text-[11px]">
                <div className="inline-flex rounded-full bg-white/10 p-0.5">
                  <span className="rounded-full bg-[#f5f3ee] px-2.5 py-1 font-medium text-[#111111]">1 mo</span>
                  <span className="px-2.5 py-1 text-[#9a9892]">3 mo</span>
                  <span className="px-2.5 py-1 text-[#9a9892]">6 mo</span>
                  <span className="px-2.5 py-1 text-[#9a9892]">Year</span>
                </div>
                <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center">
                  <Calendar className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06] grid grid-cols-3 text-xs">
                <div>
                  <div className="text-[10px] text-[#8b8984]">Daily avg</div>
                  <div className="font-semibold tabular-nums">₹2,229</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#8b8984]">Income</div>
                  <div className="font-semibold tabular-nums">₹92,312</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#8b8984]">Left</div>
                  <div className="font-semibold tabular-nums">₹54,427</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>Where it went</span>
                  <span className="text-[11px] text-[#8b8984]">Spent | Income</span>
                </div>
                {[
                  { label: "Rent", amt: "₹18,000", pct: 48 },
                  { label: "Food", amt: "₹8,850", pct: 23 },
                  { label: "Travel", amt: "₹6,000", pct: 16 },
                ].map((row) => (
                  <div key={row.label} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>{row.label}</span>
                      <span className="tabular-nums text-[#d6d4ce]">
                        {row.amt} <span className="text-[#8b8984]">({row.pct}%)</span>
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#f97316]"
                        style={{ width: `${row.pct * 1.6}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center text-xs">&lsaquo;</span>
                <span className="h-7 w-7 rounded-full bg-white/10 inline-flex items-center justify-center text-xs">•••</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-white/10 inline-flex items-center justify-center text-lg">🏝️</span>
                <div>
                  <div className="text-base font-semibold">Goa trip</div>
                  <div className="text-[11px] text-[#8b8984]">Trip · Day 5 of 6</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#8b8984]">You get back</div>
                  <div className="text-3xl font-bold text-[#22c55e] tabular-nums">₹13,200</div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(6)}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10 cursor-pointer"
                >
                  Settle up &rsaquo;
                </button>
              </div>
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span>🐣 🦊 🐷 🐨 You, Mia, Dev, Jo</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px]">+ Invite</span>
                </div>
                <div className="grid grid-cols-3 rounded-full bg-white/10 p-0.5 text-center text-[11px]">
                  <span className="rounded-full bg-[#2a2a2a] py-1 text-white">Expenses</span>
                  <span className="py-1 text-[#8b8984]">Settle up</span>
                  <span className="py-1 text-[#8b8984]">Totals</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Beachside stay</div>
                      <div className="text-[10px] text-[#8b8984]">You paid ₹24,000</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-[#22c55e]">you lent</div>
                      <div className="font-semibold text-[#22c55e] tabular-nums">₹18,000</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-2">
                    <div>
                      <div className="font-medium">Scooter rental</div>
                      <div className="text-[10px] text-[#8b8984]">Jo paid ₹6,400</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-[#f87171]">you borrowed</div>
                      <div className="font-semibold text-[#f87171] tabular-nums">₹1,600</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-full bg-[#f5f3ee] py-2.5 text-center text-xs font-semibold text-[#111111]">
                + Add expense
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-white/10 inline-flex items-center justify-center text-lg">🏠</span>
                <div>
                  <div className="text-base font-semibold">Flat 402</div>
                  <div className="text-[11px] text-[#8b8984]">Flatmates</div>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#8b8984]">You owe</div>
                <div className="text-3xl font-bold text-[#f87171] tabular-nums">₹1,350</div>
                <div className="text-xs text-[#8b8984]">to Priya</div>
              </div>
              <div className="rounded-2xl bg-[#181818] p-3.5 border border-white/[0.06] space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-full bg-[#EC4899]/20 inline-flex items-center justify-center">🐷</span>
                  <div>
                    <div className="text-xs text-[#8b8984]">You pay Priya</div>
                    <div className="text-base font-bold tabular-nums">₹1,350</div>
                  </div>
                </div>
                <div className="rounded-full bg-[#f5f3ee] py-2.5 text-center text-xs font-semibold text-[#111111]">
                  Pay ₹1,350 with UPI
                </div>
                <div className="rounded-full border border-white/15 py-2 text-center text-xs text-[#d6d4ce]">
                  Record payment
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-3">
              <div className="text-xs text-[#9a9892]">Recurring payments</div>
              <div className="text-3xl font-bold tabular-nums">
                {recurringMode === "month" ? "₹46,313" : "₹5,55,756"}
              </div>
              <div className="text-[11px] text-[#8b8984]">
                Estimated: ₹1,423 subscriptions, ₹44,890 bills
              </div>
              <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setRecurringMode("month")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    recurringMode === "month" ? "bg-[#f5f3ee] text-[#111111] font-medium" : "text-[#9a9892]"
                  }`}
                >
                  A month
                </button>
                <button
                  type="button"
                  onClick={() => setRecurringMode("year")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    recurringMode === "year" ? "bg-[#f5f3ee] text-[#111111] font-medium" : "text-[#9a9892]"
                  }`}
                >
                  A year
                </button>
              </div>
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06]">
                <div className="text-xs font-medium mb-2">25 Oct to 24 Nov</div>
                <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] text-[#8b8984]">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <span key={i}>{d}</span>
                  ))}
                  {[26, 27, 28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(
                    (day) => {
                      const isDue = day === 10 || day === 12 || day === 15 || day === 18;
                      return (
                        <div
                          key={day}
                          className={`h-6 rounded-lg flex items-center justify-center ${
                            day === 15
                              ? "border border-[#f97316] bg-[#f97316]/20 text-white font-bold"
                              : isDue
                              ? "bg-white/10 text-white"
                              : ""
                          }`}
                        >
                          {day}
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span>Coral card bill · Wednesday</span>
                <span className="tabular-nums font-medium">₹2,394</span>
              </div>
            </div>
          )}

          {step === 8 && (
            <div className="space-y-3">
              <div className="text-xs text-[#9a9892]">New laptop</div>
              <div className="flex items-end gap-1.5 h-20">
                {[30, 52, 68, 92, 45, 45, 45].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-md ${
                      i === 3 ? "bg-[#f97316]" : i < 3 ? "bg-[#f5f3ee]" : "bg-white/15"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06] flex items-center gap-3">
                <OrangeCatMascot className="w-10 h-8 shrink-0" />
                <p className="text-xs text-[#d6d4ce]">
                  <strong className="text-[#22c55e]">₹11,890 ahead</strong> — yours around mid January.
                </p>
              </div>
              <div className="rounded-2xl bg-[#181818] p-3 border border-white/[0.06] space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold tabular-nums">₹0</span>
                  <span className="text-[11px] text-[#8b8984]">of ₹13,278 this month</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="rounded-full bg-[#f5f3ee] py-2 text-center text-xs font-semibold text-[#111111]">
                    Put aside
                  </span>
                  <span className="rounded-full bg-white/10 py-2 text-center text-xs font-medium">
                    I bought it
                  </span>
                </div>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-[#8b8984]">Month by month</div>
                <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                  <span>Sep</span>
                  <span className="tabular-nums text-[#22c55e]">₹20,000 (+₹5,378)</span>
                </div>
                <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                  <span>Aug</span>
                  <span className="tabular-nums">₹20,640</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Floating Dock */}
        <div className="absolute bottom-3 left-3 right-3 rounded-full border border-white/10 bg-[#1a1a1a]/95 backdrop-blur px-3 py-1.5 flex items-center justify-between text-[#8b8984]">
          <button type="button" onClick={() => setStep(0)} className={step === 0 ? "text-white" : ""}>
            <Home className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setStep(3)} className={step === 3 ? "text-white" : ""}>
            <Receipt className="h-4 w-4" />
          </button>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ee] px-3 py-1 text-[#111111]">
            <button type="button" onClick={() => setStep(1)} className="cursor-pointer">
              <Plus className="h-4 w-4" />
            </button>
            <span className="h-3.5 w-px bg-black/20" />
            <button type="button" onClick={() => setStep(2)} className="cursor-pointer">
              <Mic className="h-4 w-4" />
            </button>
          </div>
          <button type="button" onClick={() => setStep(5)} className={step === 5 || step === 6 ? "text-white" : ""}>
            <Users className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setStep(4)} className={step === 4 ? "text-white" : ""}>
            <BarChart3 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom pagination controls */}
      <div
        className="mt-4 flex items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="h-9 w-9 rounded-full border border-white/15 bg-white/5 inline-flex items-center justify-center text-white disabled:opacity-30 cursor-pointer"
          aria-label="Previous screen"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {SCREENS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === step ? "w-5 bg-[#f5f3ee]" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
              aria-label={`Screen ${idx + 1}: ${s.title}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(SCREENS.length - 1, s + 1))}
          disabled={step === SCREENS.length - 1}
          className="h-9 w-9 rounded-full bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
          aria-label="Next screen"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
