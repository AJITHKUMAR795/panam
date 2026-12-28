import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, X, Infinity as InfinityIcon, ShieldOff, QrCode, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const ROWS = [
  { feature: "Daily expense limit (free tier)", panam: "Unlimited", other: "4 expenses / day" },
  { feature: "Ads & upgrade countdowns", panam: "None", other: "Video ads + 10s waits" },
  { feature: "Personal salary-day budget in same app", panam: "Yes (all accounts)", other: "No" },
  { feature: "UPI QR settle-up", panam: "Built-in pre-filled QR", other: "Manual / external" },
  { feature: "WhatsApp pay-link reminders", panam: "One tap, no app needed", other: "Requires Splitwise account" },
  { feature: "Voice & Hinglish batch entry", panam: "Built-in (Say it)", other: "No" },
  { feature: "Offline logging", panam: "Full offline support", other: "Limited" },
  { feature: "AI Assistant (MCP)", panam: "Claude, ChatGPT, Gemini, Grok", other: "No" },
];

export default function PanamVsSplitwisePage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <div className="text-xs text-[#8b8984]">
            <Link href="/" className="hover:text-white">Home</Link> &rsaquo; Compare &rsaquo; Splitwise
          </div>
          <div className="flex items-center justify-center gap-4">
            <span className="h-14 w-14 rounded-2xl bg-[#f5f3ee] text-[#111111] text-2xl font-bold inline-flex items-center justify-center">
              ₹
            </span>
            <span className="text-sm text-[#8b8984]">vs</span>
            <span className="h-14 w-14 rounded-2xl bg-[#1cc29f]/20 border border-[#1cc29f]/40 text-[#1cc29f] text-2xl font-bold inline-flex items-center justify-center">
              S
            </span>
          </div>
          <h1 className="font-serif-display text-5xl sm:text-7xl">Panam vs Splitwise</h1>
          <p className="text-sm sm:text-base text-[#9a9892] leading-relaxed">
            Split as many bills as you like, with no ads and no wait. Settle up
            through your UPI app, remind friends on WhatsApp with a link they
            can pay from, and keep your own spending in the same app.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/download" className="rounded-full bg-[#f5f3ee] px-6 py-2.5 text-sm font-semibold text-[#111111]">
              Get it on Google Play
            </Link>
            <Link href="/app/groups" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-6 py-2.5 text-sm font-medium">
              Open on web <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold">Where Panam is ahead</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: InfinityIcon, color: "text-indigo-400", title: "Unlimited daily splits", desc: "Log 20 expenses on a Goa trip without hitting a daily paywall." },
              { icon: ShieldOff, color: "text-rose-400", title: "Zero ads or countdowns", desc: "No 10-second wait screens before adding a flatmate expense." },
              { icon: QrCode, color: "text-emerald-400", title: "Instant UPI QR codes", desc: "Generate pre-filled UPI QR codes and links inside every settlement." },
              { icon: MessageCircle, color: "text-amber-400", title: "WhatsApp friendly", desc: "Friends don't need an account to view their balance or pay via UPI." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-2.5">
                <c.icon className={`h-5 w-5 ${c.color}`} />
                <div className="font-semibold text-base">{c.title}</div>
                <p className="text-sm text-[#9a9892]">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#151515] overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#8b8984]">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5 text-[#f5f3ee]">Panam</th>
                <th className="p-4 sm:p-5">Splitwise (Free)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {ROWS.map((r) => (
                <tr key={r.feature}>
                  <td className="p-4 sm:p-5 text-[#d6d4ce]">{r.feature}</td>
                  <td className="p-4 sm:p-5 font-medium text-[#22c55e]">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-4 w-4 shrink-0" /> {r.panam}
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-[#8b8984]">
                    <span className="inline-flex items-center gap-1.5">
                      <X className="h-4 w-4 text-[#f87171] shrink-0" /> {r.other}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
      <Footer />
    </div>
  );
}
