import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function VoiceExpenseTrackerPage() {
  return (
    <EditorialPageShell
      breadcrumb="Voice expense tracking"
      title="Say it once."
      mutedTitle="English or Hinglish."
      subtitle="Speak or type multiple expenses in one go—like “Dinner 840, auto 120” or “Chai bees rupaye, kal metro 60 from cash”. Review the parsed list before saving."
      rightSlot={
        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-3 text-xs">
          <div className="text-[#8b8984]">Example inputs Panam understands</div>
          {[
            "Dinner 840, auto 120",
            "Chai bees rupaye, samosa tees",
            "Kal uber 240 from coral card",
            "Swiggy 486, kirana 650 cash",
          ].map((ex) => (
            <div
              key={ex}
              className="rounded-xl bg-[#111111] border border-white/[0.06] px-4 py-2.5 font-mono text-[#f5f3ee]"
            >
              “{ex}”
            </div>
          ))}
        </div>
      }
      sections={[
        {
          id: "hinglish",
          heading: "Understands Hinglish numbers, dates, and accounts",
          paragraphs: [
            "Panam recognizes Hindi number words (das, bees, pachaas, sau, dedh sau, hazaar), relative days (aaj, kal, parso), and account hints (cash, coral card, everyday) right in your sentence.",
          ],
        },
        {
          id: "privacy",
          heading: "Review first, zero stored audio",
          paragraphs: [
            "Panam never saves audio clips. Every parsed entry appears in a clear review checklist so you can adjust amounts or uncheck anything before it hits your ledger.",
          ],
        },
      ]}
      keepReading={[
        { title: "Connect an AI assistant", href: "/panam-mcp", desc: "Type the same natural sentences in Claude or ChatGPT." },
        { title: "Expense tracker for India", href: "/expense-tracker-india", desc: "Built for Indian merchants and accounts." },
        { title: "Salary-day budgeting", href: "/salary-day-budget", desc: "Every entry lands in the right salary cycle." },
      ]}
    />
  );
}
