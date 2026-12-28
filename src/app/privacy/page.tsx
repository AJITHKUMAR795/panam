import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8">
        <h1 className="font-serif-display text-5xl">Privacy policy</h1>
        <p className="text-sm text-[#8b8984]">Effective November 2026 · Panam</p>
        <div className="space-y-6 text-sm leading-relaxed text-[#9a9892]">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#f5f3ee]">1. Zero ads, zero data selling</h2>
            <p>
              Panam contains no third-party advertising SDKs, behavioral trackers, or
              data-broker integrations. Your personal expenses, salary cycle, and
              group splits are never sold or used for credit scoring or loan ads.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#f5f3ee]">2. Phone-only & synced storage</h2>
            <p>
              When you use Panam without signing in, your ledger lives locally on
              your device. When you sign in to sync across devices, data is
              transmitted over encrypted HTTPS.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#f5f3ee]">3. Your rights & deletion</h2>
            <p>
              In line with India&apos;s Digital Personal Data Protection (DPDP) Act,
              you can export or permanently delete your account and ledger data at
              any time from Settings or via /delete-account.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
