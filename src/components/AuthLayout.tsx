"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Sun, Moon } from "lucide-react";
import { OrangeCatMascot } from "./Stickers";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const [darkRight, setDarkRight] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row transition-colors ${
        darkRight ? "bg-[#111111] text-[#f5f3ee]" : "bg-[#FAFAFA] text-[#111111]"
      }`}
    >
      {/* Left Rounded Brand Card */}
      <div className="p-3 sm:p-5 lg:w-[46%] flex">
        <div className="relative w-full rounded-[28px] bg-[#0D0D0D] text-[#f5f3ee] p-7 sm:p-10 flex flex-col justify-between overflow-hidden min-h-[340px] lg:min-h-[calc(100vh-40px)]">
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="h-9 w-9 rounded-full bg-white/10 inline-flex items-center justify-center text-white hover:bg-white/20"
              aria-label="Back to home"
            >
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 font-semibold">
              <span className="h-7 w-7 rounded-lg bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center font-bold text-sm">
                ₹
              </span>
              panam
            </Link>
          </div>

          {/* Copy */}
          <div className="my-10 space-y-2 max-w-sm">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
            <p className="text-sm text-[#9a9892]">{subtitle}</p>
          </div>

          {/* Minimalist Bar Chart + Peeking Orange Cat */}
          <div className="relative flex items-end justify-between pt-8">
            <div className="flex items-end gap-2 h-24">
              {[28, 52, 22, 72, 36, 84, 24, 48, 96, 38, 60, 24, 78, 30].map(
                (h, i) => (
                  <div
                    key={i}
                    className={`w-3 sm:w-3.5 rounded-t-md ${
                      i === 12 ? "bg-[#f97316]" : "bg-[#f5f3ee]"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                )
              )}
            </div>
            <div className="-mb-7 -mr-2">
              <OrangeCatMascot className="w-24 h-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
        <div className="hidden lg:block" />

        <div className="mx-auto w-full max-w-sm space-y-5">{children}</div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#7a7872]">
          <span>Your money is personal. Your data stays yours.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
            <button
              type="button"
              onClick={() => setDarkRight(!darkRight)}
              aria-label="Toggle theme"
              className={`h-8 w-8 rounded-full inline-flex items-center justify-center border cursor-pointer ${
                darkRight
                  ? "border-white/15 bg-white/5 text-white"
                  : "border-black/10 bg-black/5 text-[#111111]"
              }`}
            >
              {darkRight ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
