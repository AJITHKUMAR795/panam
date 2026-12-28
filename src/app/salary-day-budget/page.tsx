import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function SalaryDayBudgetPage() {
  const calendarVisual = (
    <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-5">
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="rounded-2xl bg-[#111111] p-4 border border-white/[0.06]">
          <div className="font-semibold mb-3">October 2026</div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#8b8984]">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
            {Array.from({ length: 31 }).map((_, i) => {
              const day = i + 1;
              const isStart = day === 10;
              const inCycle = day >= 10;
              return (
                <div
                  key={day}
                  className={`h-6 rounded flex items-center justify-center ${
                    isStart
                      ? "bg-[#f5f3ee] text-[#111111] font-bold"
                      : inCycle
                      ? "bg-[#312e4a] text-[#e0def4]"
                      : "text-[#6c6a65]"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-2xl bg-[#111111] p-4 border border-white/[0.06]">
          <div className="font-semibold mb-3">November 2026</div>
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#8b8984]">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
            {Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1;
              const isNext = day === 10;
              const inCycle = day < 10;
              return (
                <div
                  key={day}
                  className={`h-6 rounded flex items-center justify-center ${
                    isNext
                      ? "border border-[#f5f3ee] text-white font-bold"
                      : inCycle
                      ? "bg-[#312e4a] text-[#e0def4]"
                      : "text-[#6c6a65]"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9a9892]">
        <span>● Salary day, the 10th</span>
        <span>■ One salary month</span>
        <span className="font-mono text-[#f5f3ee]">October = 10 Oct – 9 Nov</span>
      </div>
    </div>
  );

  return (
    <EditorialPageShell
      breadcrumb="Salary-day budget"
      title="Budget from salary day,"
      mutedTitle="not from the 1st."
      subtitle="A salary-day budget runs from one salary day to the next, not from the 1st to the 31st. In Panam you set the day your month starts. Paid on the 10th? Your month runs from the 10th to the 9th, and totals, exports and summaries all follow it."
      rightSlot={calendarVisual}
      anchors={[
        { id: "what", label: "What is a salary-day month?" },
        { id: "why", label: "Why not just use calendar months?" },
        { id: "example", label: "A worked example" },
        { id: "how", label: "How does Panam do it?" },
      ]}
      sections={[
        {
          id: "what",
          heading: "What is a salary-day month?",
          paragraphs: [
            "Most expense trackers force every user into January 1–31, February 1–28, and so on. If your salary arrives on the 25th, 1st, 7th, or 10th, a calendar month splits one paycheck across two reporting windows.",
            "In Panam, you pick your salary day once (1 to 31). Your cycle starts on that day and ends the night before your next payday—so every month holds exactly one salary and everything it paid for.",
          ],
        },
        {
          id: "why",
          heading: "Why not just use calendar months?",
          paragraphs: [
            "If you get paid ₹72,000 on the 25th and pay ₹18,000 rent on the 5th, a 1st–31st tracker makes the end of the calendar month look artificially rich and the first week look broken.",
            "Aligning your budget to salary day eliminates fake surpluses and shows an accurate 'Left for N days' number every morning.",
          ],
        },
        {
          id: "example",
          heading: "A worked ₹72,000 salary example",
          paragraphs: [
            "Suppose your salary is ₹72,000 credited on the 25th of October. Between Oct 25 and Oct 31, you spend ₹6,500 on groceries and travel. Between Nov 1 and Nov 24, you pay ₹18,000 rent, ₹20,000 SIP, and ₹14,000 on food & bills.",
            "A calendar tracker puts ₹6,500 in October and ₹52,000 in November—splitting your paycheck in half. Panam places the entire ₹72,000 income and ₹58,500 outflow inside one Oct 25 – Nov 24 cycle, showing ₹13,500 genuinely left over.",
          ],
        },
        {
          id: "how",
          heading: "How does Panam do it?",
          paragraphs: [
            "Set your salary day in Settings (even 29, 30, or 31—shorter months like February clamp gracefully to the last day). Instantly, your Home bar chart, Analytics cumulative line chart, Recurring bill calendar, and Savings goals recalculate around that exact cycle.",
          ],
        },
      ]}
      keepReading={[
        { title: "An expense tracker for India", href: "/expense-tracker-india", desc: "Indian brands, INR lakh formatting, and multi-account clarity." },
        { title: "Split expenses with UPI", href: "/split-expenses-upi", desc: "Keep only your share in your monthly budget while tracking group IOUs." },
        { title: "Voice expense tracking", href: "/voice-expense-tracker", desc: "Log multiple expenses in English or Hinglish in one sentence." },
      ]}
    />
  );
}
