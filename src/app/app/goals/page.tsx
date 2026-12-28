"use client";

import React, { useState } from "react";
import { Plus, Check } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { OrangeCatMascot } from "@/components/Stickers";
import { usePanam } from "@/lib/store";
import { formatINR } from "@/lib/format";

export default function GoalsPage() {
  const { state, contributeGoal, completeGoal, addGoal } = usePanam();
  const [selectedId, setSelectedId] = useState(state.goals[0]?.id ?? "");
  const [depositAmt, setDepositAmt] = useState("13278");
  const [newOpen, setNewOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newDate, setNewDate] = useState("2027-06-15");

  const goal = state.goals.find((g) => g.id === selectedId) ?? state.goals[0];

  const remaining = goal ? Math.max(0, goal.targetAmount - goal.savedAmount) : 0;
  const monthsLeft = goal
    ? Math.max(
        1,
        Math.round(
          (new Date(goal.targetDate).getTime() - Date.now()) / (30 * 24 * 60 * 60 * 1000)
        )
      )
    : 1;
  const monthlyNeed = Math.round(remaining / monthsLeft);

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number(newTarget);
    if (!newTitle.trim() || !Number.isFinite(target) || target <= 0) return;
    addGoal({
      title: newTitle.trim(),
      targetAmount: target,
      savedAmount: 0,
      targetDate: newDate,
      emoji: "🎯",
    });
    setNewTitle("");
    setNewTarget("");
    setNewOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-display text-4xl">Savings goals</h1>
            <p className="text-xs text-[#8b8984]">
              Panam calculates what to set aside each salary day.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> New goal
          </button>
        </div>

        {/* Goal Selector */}
        <div className="flex flex-wrap gap-2">
          {state.goals.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`rounded-2xl border px-4 py-2.5 text-left cursor-pointer ${
                g.id === goal?.id
                  ? "border-[#f97316] bg-[#1c1c1c]"
                  : "border-white/10 bg-[#151515]"
              }`}
            >
              <div className="text-sm font-semibold">
                {g.emoji} {g.title}
              </div>
              <div className="text-xs text-[#8b8984] tabular-nums">
                {formatINR(g.savedAmount)} / {formatINR(g.targetAmount)}
              </div>
            </button>
          ))}
        </div>

        {goal && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-[#8b8984]">Target by {goal.targetDate}</div>
                  <div className="mt-1 text-4xl font-bold tabular-nums">
                    {formatINR(goal.savedAmount)}
                  </div>
                  <div className="text-sm text-[#8b8984]">
                    of {formatINR(goal.targetAmount)}
                  </div>
                </div>
                {goal.completed && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#22c55e]/15 px-3 py-1 text-xs font-semibold text-[#22c55e]">
                    <Check className="h-3.5 w-3.5" /> Bought!
                  </span>
                )}
              </div>

              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#f97316] transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((goal.savedAmount / goal.targetAmount) * 100)
                    )}%`,
                  }}
                />
              </div>

              <div className="rounded-2xl bg-[#1d1d1d] p-4 flex items-center gap-4 border border-white/[0.06]">
                <OrangeCatMascot className="w-12 h-9 shrink-0" />
                <div className="text-sm text-[#d6d4ce]">
                  {goal.completed
                    ? "You hit your goal! Time to celebrate."
                    : `Set aside ${formatINR(monthlyNeed)} per salary day for ${monthsLeft} months to reach ${formatINR(goal.targetAmount)}.`}
                </div>
              </div>

              {!goal.completed && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <input
                    type="number"
                    min={100}
                    value={depositAmt}
                    onChange={(e) => setDepositAmt(e.target.value)}
                    className="w-36 rounded-full bg-[#222222] border border-white/10 px-4 py-2 text-sm tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => contributeGoal(goal.id, Number(depositAmt) || 0)}
                    className="rounded-full bg-[#f5f3ee] px-5 py-2 text-xs font-semibold text-[#111111] hover:bg-white cursor-pointer"
                  >
                    Put aside
                  </button>
                  <button
                    type="button"
                    onClick={() => completeGoal(goal.id)}
                    className="rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-[#f5f3ee] hover:bg-white/10 cursor-pointer"
                  >
                    I bought it
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
              <h3 className="text-base font-semibold">Month by month</h3>
              <div className="space-y-2.5">
                {goal.contributions.length === 0 ? (
                  <p className="text-xs text-[#8b8984]">No contributions recorded yet.</p>
                ) : (
                  goal.contributions.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3 text-sm"
                    >
                      <div>
                        <div className="font-medium">{c.monthLabel}</div>
                        <div className="text-xs text-[#8b8984]">{c.date}</div>
                      </div>
                      <span className="font-semibold text-[#22c55e] tabular-nums">
                        +{formatINR(c.amount)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {newOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setNewOpen(false)}
        >
          <form
            onSubmit={handleCreateGoal}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#151515] p-6 space-y-4"
          >
            <h3 className="font-semibold">Create savings goal</h3>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Goal name (e.g. Bali trip)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <input
              type="number"
              required
              min={1000}
              value={newTarget}
              onChange={(e) => setNewTarget(e.target.value)}
              placeholder="Target amount (₹)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#f5f3ee] py-2.5 text-sm font-semibold text-[#111111] cursor-pointer"
            >
              Create goal
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
