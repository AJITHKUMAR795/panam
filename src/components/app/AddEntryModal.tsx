"use client";

import React, { useState, useEffect } from "react";
import { X, Delete, Check } from "lucide-react";
import { usePanam } from "@/lib/store";
import type { EntryType } from "@/lib/types";
import { toIsoDate } from "@/lib/format";
import { CategoryIcon } from "@/components/CategoryIcon";

function evaluateCalc(expr: string): number {
  const sanitized = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  if (!/^[0-9+\-*/.\s]+$/.test(sanitized)) return 0;
  try {
    // Simple safe arithmetic evaluation using Function after strict regex check
    const fn = new Function(`return (${sanitized});`);
    const result = Number(fn());
    return Number.isFinite(result) && result > 0 ? Math.round(result * 100) / 100 : 0;
  } catch {
    return 0;
  }
}

export function AddEntryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, addEntry } = usePanam();
  const [type, setType] = useState<EntryType>("expense");
  const [expr, setExpr] = useState("486");
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("food-delivery");
  const [accountId, setAccountId] = useState("everyday");
  const [toAccountId, setToAccountId] = useState("rainy-day");
  const [date, setDate] = useState(toIsoDate(new Date()));
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (open) {
      setSavedToast(false);
    }
  }, [open]);

  if (!open) return null;

  const relevantCategories = state.categories.filter((c) =>
    type === "income" ? c.kind === "income" : c.kind === "expense"
  );
  const selectedCat =
    state.categories.find((c) => c.id === categoryId) ?? relevantCategories[0];
  const computedAmount = evaluateCalc(expr);

  const handleKey = (key: string) => {
    if (key === "⌫") {
      setExpr((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
      return;
    }
    if (key === "=") {
      const val = evaluateCalc(expr);
      if (val > 0) setExpr(String(val));
      return;
    }
    setExpr((prev) => {
      if (prev === "0" && /^\d$/.test(key)) return key;
      if (/[+\-×÷]$/.test(prev) && /[+\-×÷]/.test(key)) {
        return prev.slice(0, -1) + key;
      }
      return prev + key;
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmt = evaluateCalc(expr);
    if (finalAmt <= 0) return;

    addEntry({
      type,
      amount: finalAmt,
      title:
        title.trim() ||
        (type === "transfer"
          ? `Transfer to ${state.accounts.find((a) => a.id === toAccountId)?.name ?? "account"}`
          : selectedCat?.name ?? "Entry"),
      categoryId: type === "transfer" ? "other" : selectedCat?.id ?? "other",
      merchant: selectedCat?.brand,
      accountId,
      toAccountId: type === "transfer" ? toAccountId : undefined,
      date,
    });

    setSavedToast(true);
    setTimeout(() => {
      setTitle("");
      setExpr("0");
      onClose();
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#141414] p-5 shadow-2xl space-y-4"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/[0.08] inline-flex items-center justify-center text-[#d6d4ce] hover:bg-white/15 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="inline-flex rounded-full bg-[#222222] p-0.5 text-xs">
            {(["expense", "income", "transfer"] as EntryType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setType(t);
                  if (t === "income") setCategoryId("salary");
                  else if (t === "expense") setCategoryId("food-delivery");
                }}
                className={`rounded-full px-3.5 py-1 capitalize transition-colors cursor-pointer ${
                  type === t
                    ? "bg-[#f5f3ee] text-[#111111] font-semibold"
                    : "text-[#9a9892] hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="w-8" />
        </div>

        {/* Live Amount Display */}
        <div className="text-center py-1">
          <div className="text-4xl font-bold tracking-tight tabular-nums text-[#f5f3ee]">
            ₹{expr}
            <span className="inline-block w-0.5 h-8 bg-[#f97316] ml-0.5 align-middle" />
          </div>
          {/[+\-×÷]/.test(expr) && (
            <div className="text-xs text-[#f97316] mt-0.5 tabular-nums">
              = ₹{computedAmount.toLocaleString("en-IN")}
            </div>
          )}
          <div className="text-xs text-[#8b8984] mt-1">
            {type === "transfer" ? "Account transfer" : `${selectedCat?.name ?? "Category"}`}
          </div>
        </div>

        {/* Title / Note Input */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a note (e.g. Biryani night, Auto, Salary)"
          className="w-full rounded-2xl bg-[#1f1f1f] border border-white/[0.08] px-4 py-2.5 text-center text-sm text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none focus:border-white/25"
        />

        {/* Category Picker */}
        {type !== "transfer" && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-32 overflow-y-auto py-1">
            {relevantCategories.map((cat) => {
              const active = cat.id === selectedCat?.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl p-1.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-[#f97316] bg-[#f97316]/10"
                      : "border-transparent hover:bg-white/[0.05]"
                  }`}
                >
                  <CategoryIcon
                    iconName={cat.icon}
                    color={cat.color}
                    brand={cat.brand}
                    size="sm"
                  />
                  <span className="text-[10px] text-[#d6d4ce] line-clamp-1">
                    {cat.brand || cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Account & Date Row */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <select
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            className="rounded-xl bg-[#1f1f1f] border border-white/[0.08] px-3 py-2 text-[#f5f3ee] focus:outline-none"
          >
            {state.accounts.map((a) => (
              <option key={a.id} value={a.id} className="bg-[#181818]">
                {type === "transfer" ? `From: ${a.name}` : a.name}
              </option>
            ))}
          </select>

          {type === "transfer" ? (
            <select
              value={toAccountId}
              onChange={(e) => setToAccountId(e.target.value)}
              className="rounded-xl bg-[#1f1f1f] border border-white/[0.08] px-3 py-2 text-[#f5f3ee] focus:outline-none"
            >
              {state.accounts
                .filter((a) => a.id !== accountId)
                .map((a) => (
                  <option key={a.id} value={a.id} className="bg-[#181818]">
                    To: {a.name}
                  </option>
                ))}
            </select>
          ) : (
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl bg-[#1f1f1f] border border-white/[0.08] px-3 py-2 text-[#f5f3ee] focus:outline-none"
            />
          )}
        </div>

        {/* Calculator Keypad */}
        <div className="grid grid-cols-4 gap-1.5 text-sm font-medium">
          {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ".", "0", "⌫", "+"].map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleKey(key)}
                className="h-10 rounded-xl bg-[#222222] hover:bg-[#2d2d2d] active:scale-95 transition-all flex items-center justify-center text-[#f5f3ee] cursor-pointer"
              >
                {key === "⌫" ? <Delete className="h-4 w-4" /> : key}
              </button>
            )
          )}
        </div>

        {/* Save Button */}
        <button
          type="submit"
          disabled={computedAmount <= 0}
          className="w-full rounded-full bg-[#f5f3ee] py-3 text-sm font-semibold text-[#111111] hover:bg-white disabled:opacity-40 inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {savedToast ? (
            <>
              <Check className="h-4 w-4 text-[#22c55e]" /> Saved!
            </>
          ) : (
            `Save ₹${computedAmount.toLocaleString("en-IN")}`
          )}
        </button>
      </form>
    </div>
  );
}
