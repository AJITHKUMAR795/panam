import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function ExpenseTrackerIndiaPage() {
  return (
    <EditorialPageShell
      breadcrumb="Expense tracker for India"
      title="Built for how India"
      mutedTitle="actually spends."
      subtitle="Indian brands out of the box, en-IN lakh/crore number formatting, cash + UPI + credit card accounts, and Hinglish quick entry—with zero bank passwords."
      rightSlot={
        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-4">
          <div className="text-xs text-[#8b8984]">Pre-loaded Indian categories & brands</div>
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            {["Zomato", "Swiggy", "Blinkit", "Uber / Ola", "Rapido", "Auto", "Netflix", "JioHotstar", "Index SIP"].map(
              (b) => (
                <div
                  key={b}
                  className="rounded-xl border border-white/[0.08] bg-[#111111] px-3 py-2.5 text-center text-[#f5f3ee]"
                >
                  {b}
                </div>
              )
            )}
          </div>
        </div>
      }
      sections={[
        {
          id: "formatting",
          heading: "Lakhs and crores, formatted naturally",
          paragraphs: [
            "Every amount in Panam uses en-IN grouping (₹1,56,125 instead of ₹156,125) and tabular numerals so columns of numbers align cleanly.",
          ],
        },
        {
          id: "accounts",
          heading: "Track UPI, cash, credit cards, and SIPs together",
          paragraphs: [
            "Keep Everyday UPI, Cash in your wallet, Coral or Millennia credit cards, Rainy day savings, and Index funds in one calm view without handing over net-banking credentials.",
          ],
        },
      ]}
      keepReading={[
        { title: "Salary-day budgeting", href: "/salary-day-budget", desc: "Start your month on the day your salary lands." },
        { title: "Split expenses with UPI", href: "/split-expenses-upi", desc: "Generate pre-filled UPI QR codes for group settlements." },
        { title: "Connect an AI assistant", href: "/panam-mcp", desc: "Log expenses right from Claude, ChatGPT, Gemini, or Grok." },
      ]}
    />
  );
}
