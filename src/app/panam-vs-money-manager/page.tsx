import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, X, Cloud, Globe, Users, Mic } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const ROWS = [
  { feature: "Cross-device cloud sync", panam: "Automatic when signed in", other: "Manual backup / restore files" },
  { feature: "Full web app", panam: "Works anywhere on any browser", other: "Same-Wi-Fi PC Manager only" },
  { feature: "Shared bill splitting + UPI", panam: "Built-in groups & UPI QR", other: "Not supported" },
  { feature: "Voice & Hinglish batch entry", panam: "Multi-entry Say it", other: "One entry at a time" },
  { feature: "Salary-day month cycle", panam: "Yes (1–31 with short-month adjust)", other: "Yes" },
  { feature: "Ads", panam: "Zero ads", other: "Ad-supported free version" },
  { feature: "AI Assistant (MCP)", panam: "Claude, ChatGPT, Gemini, Grok", other: "Not supported" },
];

export default function PanamVsMoneyManagerPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <div className="text-xs text-[#8b8984]">
            <Link href="/" className="hover:text-white">Home</Link> &rsaquo; Compare &rsaquo; Money Manager
          </div>
          <h1 className="font-serif-display text-5xl sm:text-7xl">
            Panam vs Money Manager
          </h1>
          <p className="text-sm sm:text-base text-[#9a9892] leading-relaxed">
            Calm personal accounting across phone and web—without losing data
            between phones, without Wi-Fi-only desktop sync, and with group
            bill splitting built right in.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/download" className="rounded-full bg-[#f5f3ee] px-6 py-2.5 text-sm font-semibold text-[#111111]">
              Get it on Google Play
            </Link>
            <Link href="/app" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-6 py-2.5 text-sm font-medium">
              Open on web <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Cloud, title: "Effortless phone + web sync", desc: "Log offline on your phone and see the exact same ledger on your laptop anywhere." },
            { icon: Globe, title: "A real web workspace", desc: "Search, filter, split bills, and inspect analytics from any browser—not just local Wi-Fi." },
            { icon: Users, title: "Group bills stay separate", desc: "Pay ₹24,000 for a trip stay and your personal month only counts your ₹6,000 share." },
            { icon: Mic, title: "Say it in Hinglish", desc: "Log five expenses in one breath instead of tapping through forms." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-2.5">
              <c.icon className="h-5 w-5 text-[#f97316]" />
              <div className="font-semibold text-base">{c.title}</div>
              <p className="text-sm text-[#9a9892]">{c.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#151515] overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#8b8984]">
                <th className="p-4 sm:p-5">Feature</th>
                <th className="p-4 sm:p-5 text-[#f5f3ee]">Panam</th>
                <th className="p-4 sm:p-5">Money Manager</th>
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
