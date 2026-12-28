"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Mic,
  Home,
  Receipt,
  Users,
  CalendarClock,
  Target,
  BarChart3,
  Settings,
  CornerDownLeft,
  Sparkles,
} from "lucide-react";
import { usePanam } from "@/lib/store";
import { parseBatchExpenses } from "@/lib/nlp";
import { formatINR } from "@/lib/format";

export function CommandPalette({
  open,
  onClose,
  onOpenAdd,
  onOpenSay,
}: {
  open: boolean;
  onClose: () => void;
  onOpenAdd: () => void;
  onOpenSay: () => void;
}) {
  const router = useRouter();
  const { state, addEntriesBatch } = usePanam();
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setFeedback(null);
    }
  }, [open]);

  const parsedInline = useMemo(() => {
    const clean = query.replace(/^>\s*/, "").trim();
    if (!clean) return [];
    return parseBatchExpenses(clean, state.accounts, state.categories);
  }, [query, state.accounts, state.categories]);

  const actions = useMemo(
    () => [
      { id: "add", label: "Add new expense / income", hint: "Calculator", icon: Plus, run: () => { onClose(); onOpenAdd(); } },
      { id: "say", label: "Open Say it (Hinglish voice/batch)", hint: "NLP", icon: Mic, run: () => { onClose(); onOpenSay(); } },
      { id: "home", label: "Go to Dashboard", hint: "/app", icon: Home, run: () => { router.push("/app"); onClose(); } },
      { id: "entries", label: "Go to Entries Ledger", hint: "/app/entries", icon: Receipt, run: () => { router.push("/app/entries"); onClose(); } },
      { id: "groups", label: "Go to Groups & UPI Settle", hint: "/app/groups", icon: Users, run: () => { router.push("/app/groups"); onClose(); } },
      { id: "recurring", label: "Go to Recurring Bills", hint: "/app/recurring", icon: CalendarClock, run: () => { router.push("/app/recurring"); onClose(); } },
      { id: "goals", label: "Go to Savings Goals", hint: "/app/goals", icon: Target, run: () => { router.push("/app/goals"); onClose(); } },
      { id: "analytics", label: "Go to Spending Analytics", hint: "/app/analytics", icon: BarChart3, run: () => { router.push("/app/analytics"); onClose(); } },
      { id: "settings", label: "Settings & Connected Apps (MCP)", hint: "/settings/connected-apps", icon: Settings, run: () => { router.push("/settings/connected-apps"); onClose(); } },
    ],
    [onClose, onOpenAdd, onOpenSay, router]
  );

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  const logParsedNow = () => {
    if (parsedInline.length === 0) return;
    addEntriesBatch(
      parsedInline.map((d) => ({
        type: "expense",
        amount: d.amount,
        title: d.title,
        categoryId: d.categoryId,
        merchant: d.merchant,
        accountId: d.accountId,
        date: d.date,
        note: "Logged via ⌘K Command Bar",
      }))
    );
    const total = parsedInline.reduce((s, d) => s + d.amount, 0);
    setFeedback(`Added ${parsedInline.length} ${parsedInline.length === 1 ? "entry" : "entries"} (${formatINR(total)})`);
    setTimeout(() => {
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/75 backdrop-blur-md pt-[14vh] p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#161618] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        {/* Search / Instant Expense Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
          <Search className="h-4 w-4 text-[#f97316] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && parsedInline.length > 0) {
                e.preventDefault();
                logParsedNow();
              } else if (e.key === "Enter" && filteredActions.length > 0) {
                e.preventDefault();
                filteredActions[0].run();
              }
            }}
            placeholder='Jump anywhere or log directly (e.g. "chai 20, auto 120")…'
            className="flex-1 bg-transparent text-sm text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none"
          />
          <kbd className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-[#8b8984]">
            ESC
          </kbd>
        </div>

        {/* Instant Hinglish Expense Detection */}
        {parsedInline.length > 0 && (
          <div className="border-b border-white/[0.08] bg-[#f97316]/10 p-3.5">
            <button
              type="button"
              onClick={logParsedNow}
              className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-xl bg-[#f97316] text-[#111111] inline-flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#f5f3ee]">
                    {feedback ||
                      `Log ${parsedInline.map((p) => `${p.title} ₹${p.amount}`).join(" + ")}`}
                  </div>
                  <div className="text-[11px] text-[#f97316]">
                    Press Enter to save instantly to your ledger
                  </div>
                </div>
              </div>
              <CornerDownLeft className="h-4 w-4 text-[#f97316]" />
            </button>
          </div>
        )}

        {/* Quick Navigation & Actions */}
        <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
          {filteredActions.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={act.run}
              className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-[#d6d4ce] hover:bg-white/[0.07] hover:text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <act.icon className="h-4 w-4 text-[#8b8984]" />
                <span>{act.label}</span>
              </span>
              <span className="text-[11px] font-mono text-[#6c6a65]">{act.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
