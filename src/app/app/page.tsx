"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Eye,
  EyeOff,
  Plus,
  Mic,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { AddEntryModal } from "@/components/app/AddEntryModal";
import { SayItModal } from "@/components/app/SayItModal";
import { CategoryIcon } from "@/components/CategoryIcon";
import { usePanam } from "@/lib/store";
import {
  formatINR,
  formatShortDate,
  getSalaryCycle,
  getEntryPersonalAmount,
  computeGroupBalances,
} from "@/lib/format";

export default function AppDashboardPage() {
  const { state, hydrated, getAccountBalance, markRecurringPaid } = usePanam();
  const [cycleOffset, setCycleOffset] = useState(0);
  const [search, setSearch] = useState("");
  const [hideBalances, setHideBalances] = useState(false);
  const [quickAdd, setQuickAdd] = useState(false);
  const [quickSay, setQuickSay] = useState(false);

  const cycle = useMemo(
    () => getSalaryCycle(new Date(), state.profile.salaryDay, cycleOffset),
    [state.profile.salaryDay, cycleOffset]
  );

  const cycleEntries = useMemo(() => {
    return state.entries.filter(
      (e) => e.date >= cycle.startIso && e.date <= cycle.endIso
    );
  }, [state.entries, cycle.startIso, cycle.endIso]);

  const totalBalance = useMemo(
    () => state.accounts.reduce((sum, acc) => sum + getAccountBalance(acc.id), 0),
    [state.accounts, getAccountBalance]
  );

  const totalSpent = useMemo(
    () =>
      cycleEntries
        .filter((e) => e.type === "expense")
        .reduce((sum, e) => sum + getEntryPersonalAmount(e), 0),
    [cycleEntries]
  );

  const totalIncome = useMemo(
    () =>
      cycleEntries
        .filter((e) => e.type === "income")
        .reduce((sum, e) => sum + e.amount, 0),
    [cycleEntries]
  );

  const leftOver = totalIncome - totalSpent;

  // Daily bar buckets across salary cycle
  const dailyBars = useMemo(() => {
    const days: Array<{ iso: string; amount: number; isToday: boolean }> = [];
    const todayIso = new Date().toISOString().slice(0, 10);
    for (let i = 0; i < cycle.totalDays; i++) {
      const d = new Date(cycle.start);
      d.setDate(d.getDate() + i);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const iso = `${y}-${m}-${day}`;
      const dayAmt = cycleEntries
        .filter((e) => e.type === "expense" && e.date === iso)
        .reduce((s, e) => s + getEntryPersonalAmount(e), 0);
      days.push({ iso, amount: dayAmt, isToday: iso === todayIso });
    }
    return days;
  }, [cycle, cycleEntries]);

  const maxDaily = Math.max(1000, ...dailyBars.map((d) => d.amount));

  // Category spending summary
  const categoryBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of cycleEntries) {
      if (e.type !== "expense") continue;
      map[e.categoryId] = (map[e.categoryId] || 0) + getEntryPersonalAmount(e);
    }
    return Object.entries(map)
      .map(([catId, amount]) => ({
        cat: state.categories.find((c) => c.id === catId),
        amount,
        pct: totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 4);
  }, [cycleEntries, state.categories, totalSpent]);

  // Groups net balance
  const groupsNet = useMemo(
    () =>
      state.groups.reduce(
        (sum, g) => sum + computeGroupBalances(g).myNet,
        0
      ),
    [state.groups]
  );

  // Unpaid recurring bills due
  const unpaidBills = useMemo(
    () => state.recurring.filter((r) => r.lastPaidCycleKey !== cycle.key && r.lastPaidCycleKey !== "paid-seed"),
    [state.recurring, cycle.key]
  );

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? state.entries.filter(
          (e) =>
            e.title.toLowerCase().includes(q) ||
            (e.merchant && e.merchant.toLowerCase().includes(q)) ||
            (e.note && e.note.toLowerCase().includes(q))
        )
      : state.entries;
    return list.slice(0, 8);
  }, [state.entries, search]);

  const mask = (text: string) => (hideBalances ? "••••••" : text);

  if (!hydrated) {
    return (
      <AppShell>
        <div className="py-20 text-center text-sm text-[#8b8984]">
          Loading Panam ledger…
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Top Search & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a7872]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search entries, merchants, notes…"
              className="w-full rounded-full border border-white/[0.08] bg-[#161618] pl-10 pr-16 py-2 text-sm text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none focus:border-[#f97316]/50"
            />
            <span className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-[#8b8984]">
              ⌘K
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickSay(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-4 py-2 text-xs font-medium text-[#f5f3ee] hover:bg-[#242424] cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5 text-[#f97316]" /> Say it
            </button>
            <button
              type="button"
              onClick={() => setQuickAdd(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add entry
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT / MAIN COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            {/* Salary Cycle Summary Card */}
            <div className="glass-card rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs text-[#9a9892]">
                  <span>Balance</span>
                  <strong className="text-[#f5f3ee] tabular-nums">
                    {mask(formatINR(totalBalance))}
                  </strong>
                  <button
                    type="button"
                    onClick={() => setHideBalances(!hideBalances)}
                    className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
                    aria-label="Toggle balance visibility"
                  >
                    {hideBalances ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setCycleOffset((o) => o - 1)}
                    className="h-7 w-7 rounded-full border border-white/10 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-[#d6d4ce] tabular-nums">{cycle.label}</span>
                  <button
                    type="button"
                    onClick={() => setCycleOffset((o) => Math.min(0, o + 1))}
                    disabled={cycleOffset >= 0}
                    className="h-7 w-7 rounded-full border border-white/10 inline-flex items-center justify-center hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <div className="text-xs text-[#8b8984]">
                  Spent in salary cycle · Day {cycle.elapsedDays} of {cycle.totalDays}
                </div>
                <div className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
                  {mask(formatINR(totalSpent))}
                </div>
              </div>

              {/* Daily Bar Chart */}
              <div>
                <div className="flex items-end gap-1 h-24 pt-2">
                  {dailyBars.map((bar) => {
                    const pct = bar.amount > 0 ? Math.max(10, Math.round((bar.amount / maxDaily) * 100)) : 5;
                    return (
                      <div
                        key={bar.iso}
                        title={`${formatShortDate(bar.iso)}: ${formatINR(bar.amount)}`}
                        className={`flex-1 rounded-full transition-all ${
                          bar.isToday
                            ? "bg-[#f97316]"
                            : bar.amount > 0
                            ? "bg-[#f5f3ee]"
                            : "bg-white/12"
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    );
                  })}
                </div>
                <div className="mt-2 flex justify-between text-[11px] text-[#7a7872]">
                  <span>{formatShortDate(cycle.startIso)} · Salary day</span>
                  <span>{formatShortDate(cycle.endIso)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-4 text-sm">
                <div>
                  <div className="text-xs text-[#8b8984]">Money in</div>
                  <div className="font-semibold tabular-nums text-[#22c55e]">
                    {mask(formatINR(totalIncome))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#8b8984]">
                    Left for {cycle.daysLeft} days
                  </div>
                  <div className="font-semibold tabular-nums">
                    {mask(formatINR(leftOver))}
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming / Due Recurring Prompt */}
            {unpaidBills.length > 0 && (
              <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#8b8984]">Recurring due</span>
                  <Link href="/app/recurring" className="text-xs text-[#f97316] hover:underline">
                    All recurring payments &rsaquo;
                  </Link>
                </div>

                {unpaidBills.slice(0, 3).map((bill, idx) => (
                  <div
                    key={bill.id}
                    className={`flex items-center justify-between rounded-2xl p-3 ${
                      idx === 0
                        ? "bg-[#f5f3ee] text-[#111111]"
                        : "bg-white/[0.03] text-[#f5f3ee]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-8 w-8 rounded-xl inline-flex items-center justify-center ${
                          idx === 0 ? "bg-[#2563EB] text-white" : "bg-white/10"
                        }`}
                      >
                        <Wifi className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold">
                          {idx === 0 ? `Did you pay ${bill.title}?` : bill.title}
                        </div>
                        <div className={`text-xs ${idx === 0 ? "text-[#555]" : "text-[#8b8984]"}`}>
                          {formatINR(bill.amount)} · Day {bill.dueDay}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => markRecurringPaid(bill.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        idx === 0
                          ? "bg-[#111111] text-white hover:bg-black/80"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" /> Paid
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Recent Entries */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Recent entries</h2>
                <Link href="/app/entries" className="text-xs text-[#9a9892] hover:text-white">
                  See all
                </Link>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {filteredEntries.map((entry) => {
                  const cat = state.categories.find((c) => c.id === entry.categoryId);
                  const acc = state.accounts.find((a) => a.id === entry.accountId);
                  return (
                    <div key={entry.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <CategoryIcon
                          iconName={cat?.icon ?? "Receipt"}
                          color={cat?.color}
                          brand={entry.merchant || cat?.brand}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{entry.title}</div>
                          <div className="text-xs text-[#8b8984] truncate">
                            {cat?.name ?? "Other"} · {acc?.name ?? "Everyday"} ·{" "}
                            {formatShortDate(entry.date)}
                          </div>
                          {entry.note && (
                            <div className="text-[11px] text-[#f97316] truncate">{entry.note}</div>
                          )}
                        </div>
                      </div>
                      <div
                        className={`text-sm font-semibold tabular-nums shrink-0 ${
                          entry.type === "income" ? "text-[#22c55e]" : "text-[#f87171]"
                        }`}
                      >
                        {mask(
                          formatINR(entry.type === "income" ? entry.amount : -entry.amount, {
                            showSign: true,
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            {/* Accounts */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Accounts</h2>
                <span className="text-xs text-[#8b8984]">
                  {state.accounts.length} active
                </span>
              </div>
              <div className="space-y-3">
                {state.accounts.map((acc) => {
                  const bal = getAccountBalance(acc.id);
                  return (
                    <div key={acc.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-3">
                        <CategoryIcon iconName={acc.icon} color={acc.color} size="sm" />
                        <span>{acc.name}</span>
                      </div>
                      <span
                        className={`font-medium tabular-nums ${
                          bal < 0 ? "text-[#f87171]" : "text-[#f5f3ee]"
                        }`}
                      >
                        {mask(formatINR(bal))}
                      </span>
                    </div>
                  );
                })}
                <Link
                  href="/app/groups"
                  className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-sm"
                >
                  <span className="text-[#9a9892]">Split with friends</span>
                  <span
                    className={`font-semibold tabular-nums ${
                      groupsNet >= 0 ? "text-[#22c55e]" : "text-[#f87171]"
                    }`}
                  >
                    {mask(formatINR(groupsNet, { showSign: true }))}
                  </span>
                </Link>
              </div>
            </div>

            {/* Spending Breakdown */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Spending</h2>
                <Link href="/app/analytics" className="text-xs text-[#9a9892] hover:text-white inline-flex items-center gap-1">
                  See all <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {categoryBreakdown.map((item) => (
                  <div key={item.cat?.id ?? Math.random()} className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#d6d4ce]">{item.cat?.name ?? "Other"}</span>
                      <span className="tabular-nums text-[#9a9892]">
                        <strong className="text-[#f5f3ee]">{mask(formatINR(item.amount))}</strong>{" "}
                        ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(4, item.pct)}%`,
                          backgroundColor: item.cat?.color ?? "#f97316",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Goals</h2>
                <Link href="/app/goals" className="text-xs text-[#9a9892] hover:text-white">
                  See all
                </Link>
              </div>
              <div className="space-y-4">
                {state.goals.map((g) => {
                  const pct = Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100));
                  return (
                    <Link key={g.id} href="/app/goals" className="block space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span>
                          {g.emoji} {g.title}
                        </span>
                        <span className="text-xs text-[#9a9892] tabular-nums">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#f5f3ee]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-[#8b8984] tabular-nums">
                        {mask(formatINR(g.savedAmount))} of {mask(formatINR(g.targetAmount))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddEntryModal open={quickAdd} onClose={() => setQuickAdd(false)} />
      <SayItModal open={quickSay} onClose={() => setQuickSay(false)} />
    </AppShell>
  );
}
