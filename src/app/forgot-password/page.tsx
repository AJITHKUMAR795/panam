"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthLayout } from "@/components/AuthLayout";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <AuthLayout
      title="Let's get you back in"
      subtitle="Enter your email and we'll send a reset link."
    >
      {sent ? (
        <div className="rounded-2xl bg-[#22c55e]/15 border border-[#22c55e]/30 p-5 space-y-2 text-sm">
          <div className="font-semibold text-[#16a34a]">Reset link sent</div>
          <p className="text-xs text-[#78756E]">
            Check <strong>{email}</strong> for instructions to reset your Panam password.
          </p>
          <Link href="/login" className="inline-block pt-2 text-xs underline">
            Back to Sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-2xl bg-[#EFEFEF] dark:bg-white/10 px-4 py-2.5 border border-black/5">
            <label className="block text-[11px] text-[#78756E]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-transparent text-sm text-inherit placeholder:text-[#9a9892] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-[#111111] py-3 text-sm font-semibold text-white hover:bg-black/85 cursor-pointer"
          >
            Send reset link
          </button>
        </form>
      )}
      <div className="text-center text-xs text-[#78756E]">
        <Link href="/login" className="underline">
          Back to Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
