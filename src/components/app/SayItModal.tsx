"use client";

import React, { useState, useMemo } from "react";
import { X, Mic, MicOff, Check, Sparkles } from "lucide-react";
import { usePanam } from "@/lib/store";
import { parseBatchExpenses } from "@/lib/nlp";
import { CategoryIcon } from "@/components/CategoryIcon";

const SAMPLES = [
  "Dinner 840, auto 120",
  "Chai bees rupaye, samosa tees from cash",
  "Swiggy 486, kal metro 60",
  "Kirana 650, cold coffee 240 from coral card",
];

export function SayItModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { state, addEntriesBatch } = usePanam();
  const [text, setText] = useState("Dinner 840, auto 120");
  const [listening, setListening] = useState(false);
  const [excludedIds, setExcludedIds] = useState<Record<string, boolean>>({});
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const drafts = useMemo(
    () => parseBatchExpenses(text, state.accounts, state.categories),
    [text, state.accounts, state.categories]
  );

  if (!open) return null;

  const selectedDrafts = drafts.filter((d) => !excludedIds[d.id]);
  const total = selectedDrafts.reduce((acc, d) => acc + d.amount, 0);

  const startVoice = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      setText("Chai 20, auto 120 from cash");
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setText(transcript);
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const handleSaveAll = () => {
    if (selectedDrafts.length === 0) return;
    addEntriesBatch(
      selectedDrafts.map((d) => ({
        type: "expense",
        amount: d.amount,
        title: d.title,
        categoryId: d.categoryId,
        merchant: d.merchant,
        accountId: d.accountId,
        date: d.date,
        note: "Added via Say it",
      }))
    );
    setSavedMsg(`Saved ${selectedDrafts.length} entries (₹${total.toLocaleString("en-IN")})`);
    setTimeout(() => {
      setSavedMsg(null);
      onClose();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#141414] p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-[#f97316]" />
            Say it · English or Hinglish
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/[0.08] inline-flex items-center justify-center text-[#d6d4ce] hover:bg-white/15 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Voice + Input */}
        <div className="space-y-3">
          <div className="flex gap-2">
            <textarea
              rows={2}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setExcludedIds({});
              }}
              placeholder="e.g. Dinner 840, auto 120 from cash"
              className="flex-1 rounded-2xl bg-[#1f1f1f] border border-white/10 px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none focus:border-[#f97316]"
            />
            <button
              type="button"
              onClick={startVoice}
              title="Speak in English or Hinglish"
              className={`w-12 rounded-2xl inline-flex items-center justify-center transition-colors cursor-pointer ${
                listening
                  ? "bg-[#f97316] text-[#111111] animate-pulse"
                  : "bg-white/10 text-[#f5f3ee] hover:bg-white/20"
              }`}
            >
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setText(s);
                  setExcludedIds({});
                }}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#9a9892] hover:text-white cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Parsed Review List */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#1a1a1a] p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#f5f3ee]">
              Found {drafts.length} {drafts.length === 1 ? "entry" : "entries"}
            </span>
            <span className="text-[#8b8984]">Parsed on device</span>
          </div>

          {drafts.length === 0 ? (
            <p className="text-xs text-[#8b8984] py-3 text-center">
              Type an item and amount like &ldquo;Chai 20, auto 120&rdquo; to preview entries.
            </p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {drafts.map((d) => {
                const cat = state.categories.find((c) => c.id === d.categoryId);
                const acc = state.accounts.find((a) => a.id === d.accountId);
                const checked = !excludedIds[d.id];
                return (
                  <div
                    key={d.id}
                    onClick={() =>
                      setExcludedIds((prev) => ({ ...prev, [d.id]: !prev[d.id] }))
                    }
                    className="py-2.5 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <CategoryIcon
                        iconName={cat?.icon ?? "Receipt"}
                        color={cat?.color}
                        brand={d.merchant || cat?.brand}
                        size="sm"
                      />
                      <div>
                        <div className="text-sm font-medium text-[#f5f3ee]">
                          {d.title}
                        </div>
                        <div className="text-[11px] text-[#8b8984]">
                          {cat?.name ?? "Other"} · {acc?.name ?? "Everyday"} · {d.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tabular-nums">
                        ₹{d.amount.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`h-5 w-5 rounded-full inline-flex items-center justify-center border ${
                          checked
                            ? "bg-[#f5f3ee] border-[#f5f3ee] text-[#111111]"
                            : "border-white/25 text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="text-xl font-bold tabular-nums">
              ₹{total.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] text-[#8b8984]">
              {selectedDrafts.length} selected
            </div>
          </div>
          <button
            type="button"
            disabled={selectedDrafts.length === 0}
            onClick={handleSaveAll}
            className="rounded-full bg-[#f97316] px-6 py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#fb923c] disabled:opacity-40 cursor-pointer"
          >
            {savedMsg || "Save ✓"}
          </button>
        </div>
      </div>
    </div>
  );
}
