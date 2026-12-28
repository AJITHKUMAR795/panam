import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8">
        <h1 className="font-serif-display text-5xl">Terms of use</h1>
        <p className="text-sm text-[#8b8984]">Effective November 2026 · Panam</p>
        <div className="space-y-6 text-sm leading-relaxed text-[#9a9892]">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#f5f3ee]">1. Early access</h2>
            <p>
              Panam is free to use during early access for personal budgeting,
              salary-cycle tracking, and group expense splitting.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#f5f3ee]">2. Not financial advice</h2>
            <p>
              Panam helps organize your self-entered transactions and shared bills.
              It does not initiate bank transfers directly—UPI settlements open
              your chosen UPI app where you authorize payment yourself.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
