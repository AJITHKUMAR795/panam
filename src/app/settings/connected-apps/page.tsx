"use client";

import React, { useState } from "react";
import { Copy, Check, Plus, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { usePanam } from "@/lib/store";
import { getSalaryCycle } from "@/lib/format";

const ASSISTANTS = ["Claude", "ChatGPT", "Gemini", "Grok", "Claude Code"] as const;

export default function ConnectedAppsSettingsPage() {
  const { state, updateProfile, updateMcp, addAccount } = usePanam();
  const [copied, setCopied] = useState(false);
  const [accName, setAccName] = useState("");
  const [accBal, setAccBal] = useState("");

  const cycle = getSalaryCycle(new Date(), state.profile.salaryDay);

  const toggleAssistant = (name: string) => {
    const exists = state.mcp.connectedAssistants.includes(name);
    const next = exists
      ? state.mcp.connectedAssistants.filter((a) => a !== name)
      : [...state.mcp.connectedAssistants, name];
    updateMcp({ connectedAssistants: next });
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accName.trim()) return;
    addAccount({
      name: accName.trim(),
      type: "bank",
      initialBalance: Number(accBal) || 0,
      icon: "Landmark",
      color: "#F5F3EE",
    });
    setAccName("");
    setAccBal("");
  };

  return (
    <AppShell>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="font-serif-display text-4xl">Settings & Connected Apps</h1>
          <p className="text-xs text-[#8b8984]">
            Configure your salary day, UPI ID, accounts, and AI assistant MCP permissions.
          </p>
        </div>

        {/* Profile & Salary Day */}
        <section className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-5">
          <h2 className="text-base font-semibold">Salary-day cycle & profile</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <label className="block text-xs text-[#8b8984] mb-1.5">Name</label>
              <input
                type="text"
                value={state.profile.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2"
              />
            </div>
            <div>
              <label className="block text-xs text-[#8b8984] mb-1.5">Your UPI ID</label>
              <input
                type="text"
                value={state.profile.upiId}
                onChange={(e) => updateProfile({ upiId: e.target.value })}
                className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-[#8b8984] mb-1.5">
                Salary day (1–31)
              </label>
              <input
                type="number"
                min={1}
                max={31}
                value={state.profile.salaryDay}
                onChange={(e) =>
                  updateProfile({
                    salaryDay: Math.min(31, Math.max(1, Number(e.target.value) || 1)),
                  })
                }
                className="w-full rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2 tabular-nums"
              />
            </div>
          </div>
          <div className="text-xs text-[#9a9892]">
            Current salary month: <strong className="text-[#f5f3ee]">{cycle.label}</strong> ({cycle.totalDays} days)
          </div>
        </section>

        {/* Add Account */}
        <section className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-4">
          <h2 className="text-base font-semibold">Add an account</h2>
          <form onSubmit={handleAddAccount} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={accName}
              onChange={(e) => setAccName(e.target.value)}
              placeholder="Account name (e.g. HDFC Savings)"
              className="flex-1 min-w-[200px] rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2 text-sm"
            />
            <input
              type="number"
              value={accBal}
              onChange={(e) => setAccBal(e.target.value)}
              placeholder="Starting ₹ balance"
              className="w-40 rounded-xl bg-[#202020] border border-white/10 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-2 text-xs font-semibold text-[#111111] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>
        </section>

        {/* MCP Connected Apps */}
        <section className="rounded-3xl border border-white/[0.08] bg-[#161616] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#22c55e]" />
              <div>
                <h2 className="text-base font-semibold">AI Assistants (Panam MCP)</h2>
                <p className="text-xs text-[#8b8984]">
                  Connect Claude, ChatGPT, Gemini, Grok, or Claude Code.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateMcp({ enabled: !state.mcp.enabled })}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                state.mcp.enabled
                  ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30"
                  : "bg-white/10 text-[#8b8984]"
              }`}
            >
              {state.mcp.enabled ? "● MCP Enabled" : "MCP Paused"}
            </button>
          </div>

          {/* Endpoint */}
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-[#8b8984]">MCP Server Endpoint</div>
              <div className="font-mono text-xs text-[#f97316]">/api/mcp</div>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(
                  `${window.location.origin}/api/mcp`
                );
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#22c55e]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy URL"}
            </button>
          </div>

          {/* Assistants */}
          <div className="flex flex-wrap gap-2">
            {ASSISTANTS.map((name) => {
              const connected = state.mcp.connectedAssistants.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleAssistant(name)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium cursor-pointer ${
                    connected
                      ? "border-[#22c55e]/40 bg-[#22c55e]/15 text-[#22c55e]"
                      : "border-white/10 bg-white/[0.03] text-[#8b8984]"
                  }`}
                >
                  {connected ? `✓ ${name}` : `+ Connect ${name}`}
                </button>
              );
            })}
          </div>

          {/* Granular Permissions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {(["read", "add", "edit", "delete"] as const).map((perm) => {
              const active = state.mcp.permissions[perm];
              return (
                <button
                  key={perm}
                  type="button"
                  onClick={() =>
                    updateMcp({
                      permissions: { ...state.mcp.permissions, [perm]: !active },
                    })
                  }
                  className={`rounded-2xl border p-3 text-left capitalize cursor-pointer ${
                    active
                      ? "border-white/30 bg-white/[0.06] text-white"
                      : "border-white/[0.06] bg-transparent text-[#7a7872]"
                  }`}
                >
                  <div className="font-semibold">{perm}</div>
                  <div className="text-[11px] mt-0.5">
                    {active ? "Allowed" : "Blocked"}
                  </div>
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#d6d4ce] cursor-pointer">
            <input
              type="checkbox"
              checked={state.mcp.requireApproval}
              onChange={(e) => updateMcp({ requireApproval: e.target.checked })}
            />
            Always ask confirmation before an assistant adds, edits, or deletes entries
          </label>

          {/* Activity Log */}
          <div className="space-y-2 border-t border-white/[0.08] pt-4">
            <div className="text-xs font-medium text-[#8b8984]">Recent assistant activity</div>
            {state.mcp.activityLog.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#f5f3ee]">{log.assistant}</span> ·{" "}
                  <span className="text-[#9a9892]">{log.summary}</span>
                </div>
                <span className="text-[#8b8984]">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
