"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { usePanam } from "@/lib/store";

export default function DeleteAccountPage() {
  const { resetDemoData } = usePanam();
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-16 space-y-8">
        <h1 className="font-serif-display text-5xl">Delete your account</h1>
        <p className="text-sm leading-relaxed text-[#9a9892]">
          You can remove all local browser data immediately below, or request
          full deletion of any synced cloud account by emailing{" "}
          <a href="mailto:hello@panam.app" className="text-white underline">
            hello@panam.app
          </a>
          .
        </p>

        <div className="rounded-3xl border border-white/10 bg-[#171717] p-6 space-y-4">
          <h2 className="font-semibold">Reset local Panam data</h2>
          <p className="text-xs text-[#8b8984]">
            Clears your locally stored entries, groups, recurring bills, and goals
            back to a clean state.
          </p>
          {deleted ? (
            <div className="rounded-xl bg-[#22c55e]/15 border border-[#22c55e]/30 p-3 text-xs text-[#22c55e]">
              Local data reset. <Link href="/" className="underline">Return home</Link>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setDeleted(true);
              }}
              className="rounded-full bg-[#f87171] px-5 py-2 text-xs font-semibold text-[#111111] hover:bg-red-400 cursor-pointer"
            >
              Clear local data
            </button>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
