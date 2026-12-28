"use client";

import React, { useState, useMemo } from "react";
import { Plus, Check, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { CategoryIcon } from "@/components/CategoryIcon";
import { usePanam } from "@/lib/store";
import { formatINR, getSalaryCycle } from "@/lib/format";

export default function RecurringPage() {
  const { state, markRecurringPaid, addRecurringBill, deleteRecurringBill } = usePanam();
  const [viewMode, setViewMode] = useState<"month" | "year">("month");
  const [addOpen, setAddOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDay, setDueDay] = useState("15");
  const [isSub, setIsSub] = useState(true);

  const cycle = useMemo(
    () => getSalaryCycle(new Date(), state.profile.salaryDay),
    [state.profile.salaryDay]
  );

  const totals = useMemo(() => {
    const subs = state.recurring
      .filter((r) => r.isSubscription)
      .reduce((s, r) => s + r.amount, 0);
    const bills = state.recurring
      .filter((r) => !r.isSubscription)
      .reduce((s, r) => s + r.amount, 0);
    const mult = viewMode === "year" ? 12 : 1;
    return {
      total: (subs + bills) * mult,
      subs: subs * mult,
      bills: bills * mult,
    };
  }, [state.recurring, viewMode]);

  const calendarDays = useMemo(() => {
    const items: Array<{ day: number; label: string }> = [];
    for (let i = 0; i < cycle.totalDays; i++) {
      const d = new Date(cycle.start);
      d.setDate(d.getDate() + i);
      items.push({ day: d.getDate(), label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) });
    }
    return items;
  }, [cycle]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!title.trim() || !Number.isFinite(amt) || amt <= 0) return;
    addRecurringBill({
      title: title.trim(),
      amount: amt,
      categoryId: isSub ? "entertainment" : "bills",
      accountId: state.accounts[0]?.id ?? "everyday",
      dueDay: Math.min(31, Math.max(1, Number(dueDay) || 1)),
      frequency: "monthly",
      isSubscription: isSub,
    });
    setTitle("");
    setAmount("");
    setAddOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-display text-4xl">Recurring payments</h1>
            <p className="text-xs text-[#8b8984]">
              Cycle: {cycle.label} · {formatINR(totals.subs)} subscriptions,{" "}
              {formatINR(totals.bills)} bills
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-[#1a1a1a] p-1 border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("month")}
                className={`rounded-full px-3.5 py-1 cursor-pointer ${
                  viewMode === "month" ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                }`}
              >
                A month
              </button>
              <button
                type="button"
                onClick={() => setViewMode("year")}
                className={`rounded-full px-3.5 py-1 cursor-pointer ${
                  viewMode === "year" ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                }`}
              >
                A year
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add bill
            </button>
          </div>
        </div>

        <div className="text-4xl font-bold tabular-nums">{formatINR(totals.total)}</div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Salary-cycle calendar */}
          <div className="lg:col-span-5 rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
            <div className="text-sm font-semibold">{cycle.label}</div>
            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              {calendarDays.map((d) => {
                const billsDue = state.recurring.filter((r) => r.dueDay === d.day);
                const allPaid =
                  billsDue.length > 0 &&
                  billsDue.every(
                    (b) => b.lastPaidCycleKey === cycle.key || b.lastPaidCycleKey === "paid-seed"
                  );
                return (
                  <div
                    key={d.label}
                    title={billsDue.map((b) => `${b.title} (${formatINR(b.amount)})`).join(", ") || d.label}
                    className={`h-10 rounded-xl flex flex-col items-center justify-center border ${
                      billsDue.length > 0
                        ? allPaid
                          ? "border-[#22c55e]/40 bg-[#22c55e]/10 text-[#22c55e]"
                          : "border-[#f97316] bg-[#f97316]/15 text-white font-semibold"
                        : "border-white/[0.05] bg-[#121212] text-[#8b8984]"
                    }`}
                  >
                    <span>{d.day}</span>
                    {billsDue.length > 0 && (
                      <span className="h-1 w-1 rounded-full bg-current mt-0.5" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bills List */}
          <div className="lg:col-span-7 rounded-3xl border border-white/[0.08] bg-[#161616] divide-y divide-white/[0.06]">
            {state.recurring.map((bill) => {
              const cat = state.categories.find((c) => c.id === bill.categoryId);
              const isPaid =
                bill.lastPaidCycleKey === cycle.key || bill.lastPaidCycleKey === "paid-seed";
              return (
                <div
                  key={bill.id}
                  className="p-4 sm:px-6 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <CategoryIcon
                      iconName={cat?.icon ?? "Receipt"}
                      color={cat?.color}
                      brand={bill.merchant}
                    />
                    <div>
                      <div className="text-sm font-medium">{bill.title}</div>
                      <div className="text-xs text-[#8b8984]">
                        Due day {bill.dueDay} · {bill.isSubscription ? "Subscription" : "Bill"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums">
                      {formatINR(bill.amount)}
                    </span>
                    {isPaid ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#22c55e]/15 px-3 py-1 text-xs text-[#22c55e]">
                        <Check className="h-3 w-3" /> Paid
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markRecurringPaid(bill.id)}
                        className="rounded-full bg-[#f5f3ee] px-3.5 py-1 text-xs font-semibold text-[#111111] hover:bg-white cursor-pointer"
                      >
                        Mark paid
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteRecurringBill(bill.id)}
                      className="p-1.5 text-[#7a7872] hover:text-[#f87171] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {addOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setAddOpen(false)}
        >
          <form
            onSubmit={handleAdd}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#151515] p-6 space-y-4"
          >
            <h3 className="font-semibold">Add recurring payment</h3>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (e.g. Spotify, Maid, Gym)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount (₹)"
                className="rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
              />
              <input
                type="number"
                min={1}
                max={31}
                value={dueDay}
                onChange={(e) => setDueDay(e.target.value)}
                placeholder="Due day (1-31)"
                className="rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-[#d6d4ce]">
              <input
                type="checkbox"
                checked={isSub}
                onChange={(e) => setIsSub(e.target.checked)}
              />
              Subscription (otherwise counted as bill)
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-[#f5f3ee] py-2.5 text-sm font-semibold text-[#111111] cursor-pointer"
            >
              Save bill
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
