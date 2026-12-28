"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { usePanam } from "@/lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const { signIn } = usePanam();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const hasLength = password.length >= 8 && password.length <= 72;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const valid = name.trim().length > 0 && email.includes("@") && hasLength && hasLetter && hasNumber;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    signIn(email.trim(), name.trim());
    router.push("/app");
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Sync your salary-day ledger across phone and web."
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="rounded-2xl bg-[#EFEFEF] dark:bg-white/10 px-4 py-2.5 border border-black/5">
          <label className="block text-[11px] text-[#78756E]">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-transparent text-sm text-inherit placeholder:text-[#9a9892] focus:outline-none"
          />
        </div>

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

        <div className="rounded-2xl bg-[#EFEFEF] dark:bg-white/10 px-4 py-2.5 border border-black/5 flex items-center justify-between gap-2">
          <div className="flex-1">
            <label className="block text-[11px] text-[#78756E]">Password</label>
            <input
              type={showPw ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full bg-transparent text-sm text-inherit placeholder:text-[#9a9892] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="text-[#78756E] cursor-pointer"
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* Live Password Requirements */}
        <div className="space-y-1 text-xs pl-1">
          {[
            { ok: hasLength, label: "8 to 72 characters" },
            { ok: hasLetter, label: "A letter" },
            { ok: hasNumber, label: "A number" },
          ].map((rule) => (
            <div
              key={rule.label}
              className={`flex items-center gap-1.5 ${
                rule.ok ? "text-[#16a34a]" : "text-[#8b8984]"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              <span>{rule.label}</span>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={!valid}
          className="w-full rounded-full bg-[#111111] py-3 text-sm font-semibold text-white hover:bg-black/85 disabled:opacity-40 cursor-pointer"
        >
          Create account
        </button>
      </form>

      <div className="text-center text-xs text-[#78756E]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-inherit underline">
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}
