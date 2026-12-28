"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/app/AppShell";
import { CategoryIcon } from "@/components/CategoryIcon";
import { usePanam } from "@/lib/store";
import { formatINR, getSalaryCycle, getEntryPersonalAmount } from "@/lib/format";

export default function AnalyticsPage() {
  const { state } = usePanam();
  const [range, setRange] = useState<"1m" | "3m" | "6m" | "1y">("1m");
  const [kind, setKind] = useState<"expense" | "income">("expense");

  const monthsCount = range === "1m" ? 1 : range === "3m" ? 3 : range === "6m" ? 6 : 12;

  const cycle = useMemo(
    () => getSalaryCycle(new Date(), state.profile.salaryDay),
    [state.profile.salaryDay]
  );

  const rangeStartIso = useMemo(() => {
    const startCycle = getSalaryCycle(
      new Date(),
      state.profile.salaryDay,
      -(monthsCount - 1)
    );
    return startCycle.startIso;
  }, [state.profile.salaryDay, monthsCount]);

  const entriesInRange = useMemo(
    () =>
      state.entries.filter(
        (e) => e.date >= rangeStartIso && e.date <= cycle.endIso
      ),
    [state.entries, rangeStartIso, cycle.endIso]
  );

  const totalOut = useMemo(
    () =>
      entriesInRange
        .filter((e) => e.type === "expense")
        .reduce((s, e) => s + getEntryPersonalAmount(e), 0),
    [entriesInRange]
  );

  const totalIn = useMemo(
    () =>
      entriesInRange
        .filter((e) => e.type === "income")
        .reduce((s, e) => s + e.amount, 0),
    [entriesInRange]
  );

  const breakdown = useMemo(() => {
    const total = kind === "expense" ? totalOut : totalIn;
    const map: Record<string, number> = {};
    for (const e of entriesInRange) {
      if (e.type !== kind) continue;
      const amt = kind === "expense" ? getEntryPersonalAmount(e) : e.amount;
      map[e.categoryId] = (map[e.categoryId] || 0) + amt;
    }
    return Object.entries(map)
      .map(([catId, amount]) => ({
        cat: state.categories.find((c) => c.id === catId),
        amount,
        pct: total > 0 ? Math.round((amount / total) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [entriesInRange, kind, state.categories, totalOut, totalIn]);

  const dailyAvg = Math.round(totalOut / Math.max(1, cycle.elapsedDays * monthsCount));

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-display text-4xl">Spending & Analytics</h1>
            <p className="text-xs text-[#8b8984]">
              Salary cycle anchored on day {state.profile.salaryDay} ({cycle.label})
            </p>
          </div>
          <div className="inline-flex rounded-full bg-[#1a1a1a] p-1 border border-white/10 text-xs">
            {(
              [
                { id: "1m", label: "1 mo" },
                { id: "3m", label: "3 mo" },
                { id: "6m", label: "6 mo" },
                { id: "1y", label: "Year" },
              ] as const
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className={`rounded-full px-3.5 py-1 cursor-pointer ${
                  range === r.id
                    ? "bg-[#f5f3ee] text-[#111111] font-semibold"
                    : "text-[#8b8984]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cumulative Comparison Chart */}
        <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="text-xs text-[#8b8984]">
                Total {kind === "expense" ? "spent" : "income"}
              </div>
              <div className="text-4xl font-bold tabular-nums">
                {formatINR(kind === "expense" ? totalOut : totalIn)}
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#8b8984]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-[#f5f3ee]" /> Current cycle
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t border-dashed border-[#6c6a65]" /> Prior cycle
              </span>
            </div>
          </div>

          <svg viewBox="0 0 600 130" className="w-full h-36">
            <path
              d="M10 115 L90 105 L180 96 L240 54 L330 42 L430 30 L520 24 L590 18"
              fill="none"
              stroke="#52525b"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <path
              d="M10 118 L90 109 L180 102 L240 60 L330 49 L380 39"
              fill="none"
              stroke="#f5f3ee"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="380" cy="39" r="5" fill="#f97316" />
          </svg>

          <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 text-sm">
            <div>
              <div className="text-xs text-[#8b8984]">Daily avg</div>
              <div className="font-semibold tabular-nums">{formatINR(dailyAvg)}</div>
            </div>
            <div>
              <div className="text-xs text-[#8b8984]">Income</div>
              <div className="font-semibold tabular-nums text-[#22c55e]">
                {formatINR(totalIn)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#8b8984]">Left</div>
              <div className="font-semibold tabular-nums">
                {formatINR(totalIn - totalOut)}
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Where it went</h2>
            <div className="inline-flex rounded-full bg-[#222222] p-1 text-xs">
              <button
                type="button"
                onClick={() => setKind("expense")}
                className={`rounded-full px-3.5 py-1 cursor-pointer ${
                  kind === "expense" ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                }`}
              >
                Spent
              </button>
              <button
                type="button"
                onClick={() => setKind("income")}
                className={`rounded-full px-3.5 py-1 cursor-pointer ${
                  kind === "income" ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                }`}
              >
                Income
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {breakdown.map((item) => (
              <div key={item.cat?.id ?? Math.random()} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <CategoryIcon
                      iconName={item.cat?.icon ?? "Receipt"}
                      color={item.cat?.color}
                      brand={item.cat?.brand}
                      size="sm"
                    />
                    <span>{item.cat?.name ?? "Other"}</span>
                  </div>
                  <div className="tabular-nums">
                    <strong>{formatINR(item.amount)}</strong>{" "}
                    <span className="text-xs text-[#8b8984]">({item.pct}%)</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(3, item.pct)}%`,
                      backgroundColor: item.cat?.color ?? "#f97316",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
