import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function PanamMcpPage() {
  return (
    <EditorialPageShell
      breadcrumb="Connect an AI assistant (MCP)"
      title="Talk to your books"
      mutedTitle="via MCP."
      subtitle="Connect Panam to Claude, ChatGPT, Gemini, Grok, or Claude Code using our Model Context Protocol endpoint. Log expenses, query group balances, and inspect spending—with strict permission controls."
      rightSlot={
        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-3 text-xs">
          <div className="text-[#8b8984]">MCP Endpoint</div>
          <div className="rounded-xl bg-[#111111] border border-white/10 px-4 py-3 font-mono text-[#f97316]">
            /api/mcp
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 text-[#d6d4ce]">
            <div className="rounded-xl bg-white/[0.03] p-3">✓ Granular Read / Add / Edit / Delete</div>
            <div className="rounded-xl bg-white/[0.03] p-3">✓ Always asks confirmation first</div>
          </div>
        </div>
      }
      sections={[
        {
          id: "how-it-works",
          heading: "How Panam MCP works",
          paragraphs: [
            "Instead of exporting CSVs or switching tabs, you connect your AI assistant once from Settings → Connected Apps. Whenever you type “chai 20, auto 120 from cash” or “what did Goa cost me?”, the assistant calls Panam's MCP tools.",
          ],
        },
        {
          id: "safety",
          heading: "You stay in control of every write",
          paragraphs: [
            "Toggle Read, Add, Edit, and Delete independently. Keep confirmation prompts enabled so no assistant can modify your ledger without an explicit click.",
          ],
        },
      ]}
      keepReading={[
        { title: "Configure Connected Apps", href: "/settings/connected-apps", desc: "Manage MCP endpoint, permissions, and audit log." },
        { title: "Voice expense tracking", href: "/voice-expense-tracker", desc: "Built-in Hinglish batch parser." },
        { title: "Privacy policy", href: "/privacy", desc: "How your data is handled." },
      ]}
    />
  );
}
