import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function SplitExpensesUpiPage() {
  return (
    <EditorialPageShell
      breadcrumb="Split expenses with UPI"
      title="Split bills cleanly."
      mutedTitle="Settle with UPI."
      subtitle="Pay ₹24,000 for the Goa stay, split four ways, and your personal month only counts ₹6,000. When it's time to settle, scan a pre-filled UPI QR or tap to open GPay, PhonePe, or Paytm."
      rightSlot={
        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-[#9a9892]">Goa trip · Beachside stay</span>
            <span className="font-bold tabular-nums">₹24,000</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl bg-[#111111] p-4 border border-white/[0.06]">
              <div className="text-[#8b8984]">Your monthly budget sees</div>
              <div className="mt-1 text-2xl font-bold text-[#f97316] tabular-nums">₹6,000</div>
            </div>
            <div className="rounded-2xl bg-[#111111] p-4 border border-white/[0.06]">
              <div className="text-[#8b8984]">Owed back to you</div>
              <div className="mt-1 text-2xl font-bold text-[#22c55e] tabular-nums">₹18,000</div>
            </div>
          </div>
        </div>
      }
      sections={[
        {
          id: "splits",
          heading: "Equal, exact, percentage, or shares",
          paragraphs: [
            "Every trip or flatmate group supports equal splits, exact rupee amounts, percentages, or weight shares—and automatically simplifies who owes whom.",
          ],
        },
        {
          id: "upi",
          heading: "Pre-filled UPI QR & WhatsApp reminders",
          paragraphs: [
            "Panam generates standard upi://pay QR codes and links pre-filled with the exact settlement amount and recipient UPI ID. Friends don't even need a Panam account to pay you back.",
          ],
        },
      ]}
      keepReading={[
        { title: "Panam vs Splitwise", href: "/panam-vs-splitwise", desc: "Unlimited daily splits, zero ads, and UPI settlement." },
        { title: "Salary-day budgeting", href: "/salary-day-budget", desc: "Keep shared reimbursements from distorting your monthly spend." },
        { title: "Voice expense tracking", href: "/voice-expense-tracker", desc: "Log shared and personal entries in one sentence." },
      ]}
    />
  );
}
