import React from "react";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function OfflineExpenseTrackerPage() {
  return (
    <EditorialPageShell
      breadcrumb="Offline expense tracking"
      title="Works on flights,"
      mutedTitle="metros, and basements."
      subtitle="Log every rupee without waiting for mobile data. Use Panam completely offline on your device without an account, or sync across phone and web whenever you reconnect."
      rightSlot={
        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#9a9892]">Local storage status</span>
            <span className="text-[#22c55e] font-medium">● Ready offline</span>
          </div>
          <p className="text-xs text-[#8b8984] leading-relaxed">
            Every entry writes instantly to your device ledger first. No loading
            spinners, no blocked forms when your signal drops.
          </p>
        </div>
      }
      sections={[
        {
          id: "local-first",
          heading: "Local-first by design",
          paragraphs: [
            "Your entries save directly to local storage immediately. Whether you're in an underground metro or a mountain homestay, Panam opens and records expenses in under a second.",
          ],
        },
        {
          id: "sync",
          heading: "Optional cross-device sync",
          paragraphs: [
            "Prefer phone-only? Never create an account. Want your entries on your laptop too? Sign in once and your ledger syncs seamlessly.",
          ],
        },
      ]}
      keepReading={[
        { title: "Panam vs Money Manager", href: "/panam-vs-money-manager", desc: "Offline speed plus automatic web sync." },
        { title: "Voice expense tracking", href: "/voice-expense-tracker", desc: "On-device Hinglish parsing." },
        { title: "Your privacy", href: "/privacy", desc: "No ads, no data brokers." },
      ]}
    />
  );
}
