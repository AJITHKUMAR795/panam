"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { usePanam } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = usePanam();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(email.trim() || "aarav@panam.app");
    router.push("/app");
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to pick up where you left off."
    >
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

        <div className="rounded-2xl bg-[#EFEFEF] dark:bg-white/10 px-4 py-2.5 border border-black/5 flex items-center justify-between gap-2">
          <div className="flex-1">
            <label className="block text-[11px] text-[#78756E]">Password</label>
            <input
              type={showPw ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-transparent text-sm text-inherit placeholder:text-[#9a9892] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="text-[#78756E] hover:text-inherit cursor-pointer"
            aria-label="Toggle password visibility"
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-[#78756E] hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#111111] py-3 text-sm font-semibold text-white hover:bg-black/85 transition-colors cursor-pointer"
        >
          Sign in
        </button>
      </form>

      <div className="text-center space-y-2 text-xs text-[#78756E]">
        <div>
          New here?{" "}
          <Link href="/register" className="font-semibold text-inherit underline">
            Create an account
          </Link>
        </div>
        <div>
          <Link href="/app" className="text-[#f97316] hover:underline">
            Or explore instant demo ledger →
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
