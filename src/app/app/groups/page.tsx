"use client";

import React, { useState, useMemo } from "react";
import { Plus, QrCode, Check, X } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { UpiQrModal } from "@/components/app/UpiQrModal";
import { usePanam } from "@/lib/store";
import { computeGroupBalances, formatINR, formatShortDate, toIsoDate } from "@/lib/format";
import type { SplitMode } from "@/lib/types";

export default function GroupsPage() {
  const { state, addGroup, addGroupExpense, recordGroupSettlement } = usePanam();
  const [selectedId, setSelectedId] = useState(state.groups[0]?.id ?? "");
  const [tab, setTab] = useState<"expenses" | "settle" | "totals">("expenses");
  const [addExpOpen, setAddExpOpen] = useState(false);
  const [newGroupOpen, setNewGroupOpen] = useState(false);
  const [upiModal, setUpiModal] = useState<{
    payeeName: string;
    payeeUpi: string;
    amount: number;
    fromId: string;
    toId: string;
  } | null>(null);

  // Add group expense form
  const [expTitle, setExpTitle] = useState("");
  const [expAmount, setExpAmount] = useState("");
  const [paidById, setPaidById] = useState("me");
  const [splitMode, setSplitMode] = useState<SplitMode>("equal");
  const [customInputs, setCustomInputs] = useState<Record<string, string>>({});

  // New group form
  const [grpName, setGrpName] = useState("");
  const [grpSubtitle, setGrpSubtitle] = useState("Trip");
  const [grpMembersText, setGrpMembersText] = useState("Priya, Dev");

  const activeGroup = useMemo(
    () => state.groups.find((g) => g.id === selectedId) ?? state.groups[0],
    [state.groups, selectedId]
  );

  const summary = useMemo(
    () => (activeGroup ? computeGroupBalances(activeGroup) : null),
    [activeGroup]
  );

  const handleAddGroupExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeGroup) return;
    const total = Number(expAmount);
    if (!expTitle.trim() || !Number.isFinite(total) || total <= 0) return;

    const splits: Record<string, number> = {};
    const count = activeGroup.members.length;

    if (splitMode === "equal") {
      const share = Math.round((total / count) * 100) / 100;
      activeGroup.members.forEach((m) => {
        splits[m.id] = share;
      });
    } else if (splitMode === "exact") {
      activeGroup.members.forEach((m) => {
        splits[m.id] = Number(customInputs[m.id] || 0);
      });
    } else if (splitMode === "percent") {
      activeGroup.members.forEach((m) => {
        const pct = Number(customInputs[m.id] || 100 / count);
        splits[m.id] = Math.round(((total * pct) / 100) * 100) / 100;
      });
    } else {
      const totalShares = activeGroup.members.reduce(
        (s, m) => s + Number(customInputs[m.id] || 1),
        0
      );
      activeGroup.members.forEach((m) => {
        const sh = Number(customInputs[m.id] || 1);
        splits[m.id] =
          totalShares > 0 ? Math.round(((total * sh) / totalShares) * 100) / 100 : 0;
      });
    }

    addGroupExpense(activeGroup.id, {
      title: expTitle.trim(),
      amount: total,
      paidById,
      splitMode,
      splits,
      date: toIsoDate(new Date()),
      categoryId: "travel",
    });

    setExpTitle("");
    setExpAmount("");
    setCustomInputs({});
    setAddExpOpen(false);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grpName.trim()) return;
    const names = grpMembersText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const colors = ["#F97316", "#EC4899", "#22C55E", "#60A5FA"];
    const emojis = ["🦊", "🐷", "🐨", "🐯"];
    addGroup({
      name: grpName.trim(),
      subtitle: grpSubtitle.trim() || "Shared group",
      emoji: "✨",
      members: [
        {
          id: "me",
          name: "You",
          isMe: true,
          upiId: state.profile.upiId,
          avatarEmoji: "🐣",
          avatarColor: "#A855F7",
        },
        ...names.map((n, i) => ({
          id: `m-${Date.now()}-${i}`,
          name: n,
          upiId: `${n.toLowerCase().replace(/\s+/g, "")}@okicici`,
          avatarEmoji: emojis[i % emojis.length],
          avatarColor: colors[i % colors.length],
        })),
      ],
    });
    setGrpName("");
    setNewGroupOpen(false);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-display text-4xl">Groups</h1>
            <p className="text-xs text-[#8b8984]">
              Split trips & rent cleanly. Only your share enters your personal month.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewGroupOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium hover:bg-white/10 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> New group
          </button>
        </div>

        {/* Group Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {state.groups.map((g) => {
            const b = computeGroupBalances(g).myNet;
            const active = g.id === activeGroup?.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedId(g.id)}
                className={`rounded-2xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#f97316] bg-[#1d1d1d]"
                    : "border-white/10 bg-[#151515] hover:border-white/25"
                }`}
              >
                <div className="text-sm font-semibold">
                  {g.emoji} {g.name}
                </div>
                <div
                  className={`text-xs tabular-nums ${
                    b > 0 ? "text-[#22c55e]" : b < 0 ? "text-[#f87171]" : "text-[#8b8984]"
                  }`}
                >
                  {b > 0
                    ? `You get back ${formatINR(b)}`
                    : b < 0
                    ? `You owe ${formatINR(Math.abs(b))}`
                    : "All settled"}
                </div>
              </button>
            );
          })}
        </div>

        {activeGroup && summary && (
          <div className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-6">
            {/* Group Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 rounded-2xl bg-white/10 text-2xl inline-flex items-center justify-center">
                  {activeGroup.emoji}
                </span>
                <div>
                  <h2 className="text-xl font-semibold">{activeGroup.name}</h2>
                  <div className="text-xs text-[#8b8984]">
                    {activeGroup.subtitle} · {activeGroup.members.map((m) => m.name).join(", ")}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-[#8b8984]">
                    {summary.myNet >= 0 ? "You get back" : "You owe"}
                  </div>
                  <div
                    className={`text-2xl font-bold tabular-nums ${
                      summary.myNet >= 0 ? "text-[#22c55e]" : "text-[#f87171]"
                    }`}
                  >
                    {formatINR(Math.abs(summary.myNet))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAddExpOpen(true)}
                  className="rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-white cursor-pointer"
                >
                  + Add expense
                </button>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="inline-flex rounded-full bg-[#222222] p-1 text-xs">
              {(["expenses", "settle", "totals"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-full px-4 py-1.5 capitalize cursor-pointer ${
                    tab === t ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                  }`}
                >
                  {t === "settle" ? "Settle up" : t}
                </button>
              ))}
            </div>

            {tab === "expenses" && (
              <div className="divide-y divide-white/[0.06]">
                {activeGroup.expenses.map((exp) => {
                  const payer = activeGroup.members.find((m) => m.id === exp.paidById);
                  const me = activeGroup.members.find((m) => m.isMe) ?? activeGroup.members[0];
                  const myShare = me ? exp.splits[me.id] ?? 0 : 0;
                  const iPaid = payer?.isMe;
                  const netImpact = iPaid ? exp.amount - myShare : myShare;

                  return (
                    <div key={exp.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-medium">{exp.title}</div>
                        <div className="text-xs text-[#8b8984]">
                          {payer?.name ?? "Someone"} paid {formatINR(exp.amount)} ·{" "}
                          {formatShortDate(exp.date)} · {exp.splitMode}
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-[11px] ${
                            iPaid ? "text-[#22c55e]" : "text-[#f87171]"
                          }`}
                        >
                          {iPaid ? "you lent" : "you borrowed"}
                        </div>
                        <div
                          className={`text-sm font-semibold tabular-nums ${
                            iPaid ? "text-[#22c55e]" : "text-[#f87171]"
                          }`}
                        >
                          {formatINR(netImpact)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "settle" && (
              <div className="space-y-4">
                {summary.simplifiedDebts.length === 0 ? (
                  <div className="rounded-2xl bg-[#1a1a1a] p-6 text-center text-sm text-[#22c55e]">
                    ✓ Everyone in {activeGroup.name} is settled up!
                  </div>
                ) : (
                  summary.simplifiedDebts.map((debt, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-9 w-9 rounded-full bg-white/10 inline-flex items-center justify-center">
                          {debt.from.avatarEmoji}
                        </span>
                        <div className="text-sm">
                          <strong>{debt.from.name}</strong> pays <strong>{debt.to.name}</strong>
                          <div className="text-lg font-bold tabular-nums">
                            {formatINR(debt.amount)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setUpiModal({
                              payeeName: debt.to.name,
                              payeeUpi: debt.to.upiId || "friend@okicici",
                              amount: debt.amount,
                              fromId: debt.from.id,
                              toId: debt.to.id,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-white cursor-pointer"
                        >
                          <QrCode className="h-3.5 w-3.5" /> Pay with UPI
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            recordGroupSettlement(activeGroup.id, {
                              fromId: debt.from.id,
                              toId: debt.to.id,
                              amount: debt.amount,
                              date: toIsoDate(new Date()),
                              method: "upi",
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs text-[#d6d4ce] hover:bg-white/10 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" /> Record
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "totals" && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#1a1a1a] p-4 flex justify-between text-sm">
                  <span className="text-[#8b8984]">Total group spend</span>
                  <strong className="tabular-nums">{formatINR(summary.totalSpent)}</strong>
                </div>
                <div className="space-y-2">
                  {summary.memberBalances.map((mb) => (
                    <div
                      key={mb.member.id}
                      className="flex items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3 text-sm"
                    >
                      <span className="flex items-center gap-2.5">
                        <span>{mb.member.avatarEmoji}</span>
                        <span>{mb.member.name}</span>
                      </span>
                      <span
                        className={`font-semibold tabular-nums ${
                          mb.net >= 0 ? "text-[#22c55e]" : "text-[#f87171]"
                        }`}
                      >
                        {formatINR(mb.net, { showSign: true })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Group Expense Modal */}
      {addExpOpen && activeGroup && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setAddExpOpen(false)}
        >
          <form
            onSubmit={handleAddGroupExpense}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151515] p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Add shared expense</h3>
              <button type="button" onClick={() => setAddExpOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={expTitle}
              onChange={(e) => setExpTitle(e.target.value)}
              placeholder="What was it for? (e.g. Ferry tickets)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                min={1}
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                placeholder="Amount (₹)"
                className="rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
              />
              <select
                value={paidById}
                onChange={(e) => setPaidById(e.target.value)}
                className="rounded-xl bg-[#202020] border border-white/10 px-3 py-2.5 text-sm"
              >
                {activeGroup.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    Paid by {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-4 gap-1 rounded-full bg-[#202020] p-1 text-xs">
              {(["equal", "exact", "percent", "shares"] as SplitMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSplitMode(mode)}
                  className={`rounded-full py-1 capitalize cursor-pointer ${
                    splitMode === mode ? "bg-[#f5f3ee] text-[#111111] font-semibold" : "text-[#8b8984]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            {splitMode !== "equal" && (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {activeGroup.members.map((m) => (
                  <div key={m.id} className="flex items-center justify-between text-xs">
                    <span>{m.name}</span>
                    <input
                      type="number"
                      value={customInputs[m.id] ?? ""}
                      onChange={(e) =>
                        setCustomInputs((p) => ({ ...p, [m.id]: e.target.value }))
                      }
                      placeholder={
                        splitMode === "exact" ? "₹0" : splitMode === "percent" ? "%" : "1"
                      }
                      className="w-24 rounded-lg bg-[#202020] border border-white/10 px-2.5 py-1.5 text-right"
                    />
                  </div>
                ))}
              </div>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-[#f97316] py-2.5 text-sm font-semibold text-[#111111] cursor-pointer"
            >
              Add to {activeGroup.name}
            </button>
          </form>
        </div>
      )}

      {/* New Group Modal */}
      {newGroupOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setNewGroupOpen(false)}
        >
          <form
            onSubmit={handleCreateGroup}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151515] p-6 space-y-4"
          >
            <h3 className="font-semibold">Create a group</h3>
            <input
              type="text"
              required
              value={grpName}
              onChange={(e) => setGrpName(e.target.value)}
              placeholder="Group name (e.g. Coorg weekend)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={grpSubtitle}
              onChange={(e) => setGrpSubtitle(e.target.value)}
              placeholder="Type (Trip, Flatmates, Office)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={grpMembersText}
              onChange={(e) => setGrpMembersText(e.target.value)}
              placeholder="Friends (comma separated)"
              className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#f5f3ee] py-2.5 text-sm font-semibold text-[#111111] cursor-pointer"
            >
              Create group
            </button>
          </form>
        </div>
      )}

      {upiModal && activeGroup && (
        <UpiQrModal
          open={true}
          onClose={() => setUpiModal(null)}
          payeeName={upiModal.payeeName}
          payeeUpi={upiModal.payeeUpi}
          amount={upiModal.amount}
          groupName={activeGroup.name}
          onRecordPaid={() =>
            recordGroupSettlement(activeGroup.id, {
              fromId: upiModal.fromId,
              toId: upiModal.toId,
              amount: upiModal.amount,
              date: toIsoDate(new Date()),
              method: "upi",
            })
          }
        />
      )}
    </AppShell>
  );
}
