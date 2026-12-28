import React from "react";
import Link from "next/link";
import { Smartphone, Globe, Sparkles, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="font-serif-display text-6xl sm:text-7xl">Get Panam.</h1>
          <p className="text-base text-[#9a9892]">
            Track offline on Android, open the full web app from any browser, or
            add Panam to your iPhone Home Screen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Android */}
          <div className="rounded-3xl border border-white/15 bg-[#171717] p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="h-11 w-11 rounded-2xl bg-[#22c55e]/15 text-[#22c55e] inline-flex items-center justify-center">
                <Smartphone className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold">Panam for Android</h2>
              <p className="text-sm text-[#9a9892]">
                Runs on Android 7+. Works completely offline with no account, or
                syncs with your Panam account when online.
              </p>
            </div>
            <div className="space-y-2.5">
              <Link
                href="/app"
                className="block w-full rounded-full bg-[#f5f3ee] py-2.5 text-center text-sm font-semibold text-[#111111] hover:bg-white"
              >
                Launch Web App Now
              </Link>
              <div className="text-center text-[11px] text-[#8b8984]">
                Google Play Early Access · Free
              </div>
            </div>
          </div>

          {/* Web App */}
          <div className="rounded-3xl border border-[#f97316]/40 bg-[#171717] p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="h-11 w-11 rounded-2xl bg-[#f97316]/15 text-[#f97316] inline-flex items-center justify-center">
                <Globe className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold">Web app</h2>
              <p className="text-sm text-[#9a9892]">
                The complete ledger, Hinglish Say-it entry, salary-day analytics,
                UPI bill splits, and AI MCP settings—right in your browser.
              </p>
            </div>
            <div className="space-y-2.5">
              <Link
                href="/app"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#f97316] py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#fb923c]"
              >
                Open Panam Web <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="text-center text-[11px] text-[#8b8984]">
                Works on desktop & mobile browsers
              </div>
            </div>
          </div>

          {/* iPhone */}
          <div className="rounded-3xl border border-white/10 bg-[#151515] p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="h-11 w-11 rounded-2xl bg-white/10 text-[#f5f3ee] inline-flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-semibold">iPhone (coming soon)</h2>
              <p className="text-sm text-[#9a9892]">
                Native iOS app is on the roadmap. Today, open the web app in
                Safari and tap Share → Add to Home Screen.
              </p>
            </div>
            <Link
              href="/register"
              className="block w-full rounded-full border border-white/15 py-2.5 text-center text-sm font-medium text-[#f5f3ee] hover:bg-white/10"
            >
              Use Safari Web App
            </Link>
          </div>
        </div>

        {/* 3 Download FAQs */}
        <div className="border-t border-white/[0.08] pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              q: "Do I need an account to start?",
              a: "No. Start logging right away in your browser or phone-only mode. Sign in anytime if you want to sync across devices.",
            },
            {
              q: "Is early access really free?",
              a: "Yes. All features including group bill splits, UPI QR codes, and MCP assistant integrations are free during early access.",
            },
            {
              q: "Can I export my data later?",
              a: "Anytime. Export your full ledger as JSON or CSV from Settings with one click.",
            },
          ].map((faq) => (
            <div key={faq.q} className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Check className="h-4 w-4 text-[#22c55e]" />
                {faq.q}
              </div>
              <p className="text-sm text-[#9a9892] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
