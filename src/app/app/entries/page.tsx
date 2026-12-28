"use client";

import React, { useState, useMemo } from "react";
import { Search, Trash2, Download, Plus, Mic } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { AddEntryModal } from "@/components/app/AddEntryModal";
import { SayItModal } from "@/components/app/SayItModal";
import { CategoryIcon } from "@/components/CategoryIcon";
import { usePanam } from "@/lib/store";
import { formatINR, formatShortDate } from "@/lib/format";

export default function EntriesPage() {
  const { state, deleteEntry } = usePanam();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "expense" | "income" | "transfer">("all");
  const [accountFilter, setAccountFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [sayOpen, setSayOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.entries.filter((e) => {
      if (typeFilter !== "all" && e.type !== typeFilter) return false;
      if (accountFilter !== "all" && e.accountId !== accountFilter) return false;
      if (
        q &&
        !e.title.toLowerCase().includes(q) &&
        !(e.merchant || "").toLowerCase().includes(q) &&
        !(e.note || "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [state.entries, query, typeFilter, accountFilter]);

  const exportCsv = () => {
    const header = "Date,Type,Title,Merchant,Category,Account,Amount,MyShare,Note\n";
    const rows = filtered
      .map((e) => {
        const cat = state.categories.find((c) => c.id === e.categoryId)?.name ?? e.categoryId;
        const acc = state.accounts.find((a) => a.id === e.accountId)?.name ?? e.accountId;
        return [
          e.date,
          e.type,
          `"${e.title.replace(/"/g, '""')}"`,
          `"${(e.merchant || "").replace(/"/g, '""')}"`,
          `"${cat}"`,
          `"${acc}"`,
          e.amount,
          e.myShare ?? e.amount,
          `"${(e.note || "").replace(/"/g, '""')}"`,
        ].join(",");
      })
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "panam-entries.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-display text-4xl">Entries</h1>
            <p className="text-xs text-[#8b8984]">{filtered.length} transactions</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-[#d6d4ce] hover:bg-white/10 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={() => setSayOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-[#f97316] hover:bg-white/10 cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5" /> Say it
            </button>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a7872]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title, merchant, note…"
              className="w-full rounded-full border border-white/10 bg-[#171717] pl-10 pr-4 py-2 text-sm focus:outline-none"
            />
          </div>
          <div className="inline-flex rounded-full bg-[#1a1a1a] p-1 border border-white/[0.08] text-xs">
            {(["all", "expense", "income", "transfer"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`rounded-full px-3 py-1 capitalize cursor-pointer ${
                  typeFilter === t
                    ? "bg-[#f5f3ee] text-[#111111] font-semibold"
                    : "text-[#8b8984]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <select
            value={accountFilter}
            onChange={(e) => setAccountFilter(e.target.value)}
            className="rounded-full border border-white/10 bg-[#171717] px-4 py-2 text-xs text-[#f5f3ee] focus:outline-none"
          >
            <option value="all">All accounts</option>
            {state.accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        {/* Ledger List */}
        <div className="rounded-3xl border border-white/[0.08] bg-[#161616] divide-y divide-white/[0.06]">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#8b8984]">
              No matching entries found.
            </div>
          ) : (
            filtered.map((entry) => {
              const cat = state.categories.find((c) => c.id === entry.categoryId);
              const acc = state.accounts.find((a) => a.id === entry.accountId);
              return (
                <div
                  key={entry.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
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
                  <div className="flex items-center gap-4 shrink-0">
                    <span
                      className={`text-sm font-semibold tabular-nums ${
                        entry.type === "income" ? "text-[#22c55e]" : "text-[#f87171]"
                      }`}
                    >
                      {formatINR(entry.type === "income" ? entry.amount : -entry.amount, {
                        showSign: true,
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      className="p-1.5 rounded-full text-[#7a7872] hover:text-[#f87171] hover:bg-white/10 cursor-pointer"
                      aria-label={`Delete ${entry.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <AddEntryModal open={addOpen} onClose={() => setAddOpen(false)} />
      <SayItModal open={sayOpen} onClose={() => setSayOpen(false)} />
    </AppShell>
  );
}
