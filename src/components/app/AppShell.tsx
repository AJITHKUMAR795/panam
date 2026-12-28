"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Receipt,
  Users,
  CalendarClock,
  Target,
  BarChart3,
  Plus,
  Mic,
  Settings,
  LogOut,
  RotateCcw,
  Command,
} from "lucide-react";
import { usePanam } from "@/lib/store";
import { PanamLogo, PanamMark } from "@/components/PanamLogo";
import { AddEntryModal } from "./AddEntryModal";
import { SayItModal } from "./SayItModal";
import { CommandPalette } from "./CommandPalette";

const NAV_ITEMS = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/entries", label: "Entries", icon: Receipt },
  { href: "/app/groups", label: "Groups", icon: Users },
  { href: "/app/recurring", label: "Recurring", icon: CalendarClock },
  { href: "/app/goals", label: "Goals", icon: Target },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
];

export function AppShell({
  children,
  defaultAddOpen = false,
  defaultSayOpen = false,
}: {
  children: React.ReactNode;
  defaultAddOpen?: boolean;
  defaultSayOpen?: boolean;
}) {
  const pathname = usePathname();
  const { state, signOut, resetDemoData } = usePanam();
  const [addOpen, setAddOpen] = useState(defaultAddOpen);
  const [sayOpen, setSayOpen] = useState(defaultSayOpen);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0e] text-[#f5f3ee] flex">
      {/* Desktop Left Icon Rail */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-16 flex-col items-center justify-between border-r border-white/[0.08] bg-[#131315] py-4 z-40">
        <div className="flex flex-col items-center gap-3">
          <Link href="/" title="Panam Home" className="group">
            <PanamMark size="md" />
          </Link>

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            title="Command Bar (Ctrl+K)"
            className="mt-1 h-8 w-8 rounded-lg bg-white/[0.05] border border-white/10 text-[#9c9a94] hover:text-white hover:border-white/25 inline-flex items-center justify-center cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            title="Add entry"
            className="mt-2 h-9 w-9 rounded-full bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center hover:bg-white shadow-md cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setSayOpen(true)}
            title="Say it (Hinglish batch entry)"
            className="h-9 w-9 rounded-full bg-[#222222] text-[#f97316] border border-white/10 inline-flex items-center justify-center hover:bg-[#2c2c2c] cursor-pointer"
          >
            <Mic className="h-4 w-4" />
          </button>

          <nav className="mt-4 flex flex-col items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  className={`h-10 w-10 rounded-xl inline-flex items-center justify-center transition-colors ${
                    active
                      ? "bg-white/12 text-white"
                      : "text-[#7a7872] hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={resetDemoData}
            title="Reset demo data"
            className="h-9 w-9 rounded-xl text-[#7a7872] hover:text-white hover:bg-white/[0.05] inline-flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <Link
            href="/settings/connected-apps"
            title="Settings & Connected Apps"
            className={`h-9 w-9 rounded-xl inline-flex items-center justify-center transition-colors ${
              pathname.startsWith("/settings")
                ? "bg-white/12 text-white"
                : "text-[#7a7872] hover:text-white hover:bg-white/[0.05]"
            }`}
          >
            <Settings className="h-4 w-4" />
          </Link>
          {state.profile.isAuthenticated ? (
            <button
              type="button"
              onClick={signOut}
              title={`Signed in as ${state.profile.email} (Sign out)`}
              className="h-8 w-8 rounded-full bg-[#f97316] text-[#111111] text-xs font-bold inline-flex items-center justify-center cursor-pointer"
            >
              {state.profile.name.slice(0, 1).toUpperCase()}
            </button>
          ) : (
            <Link
              href="/login"
              title="Log in"
              className="h-8 w-8 rounded-full bg-white/10 text-[#d6d4ce] inline-flex items-center justify-center hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-16 pb-24 md:pb-12">
        {/* Top utility bar on mobile */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#141414]">
          <PanamLogo size="sm" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-[#d6d4ce] inline-flex items-center gap-1"
            >
              <Command className="h-3 w-3" /> K
            </button>
            <Link
              href="/app/recurring"
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#d6d4ce]"
            >
              Bills
            </Link>
            <Link
              href="/app/goals"
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#d6d4ce]"
            >
              Goals
            </Link>
            <Link
              href="/settings/connected-apps"
              className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center"
            >
              <Settings className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </div>
      </main>

      {/* Mobile Floating Bottom Dock */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 rounded-full border border-white/15 bg-[#191919]/95 backdrop-blur-xl px-4 py-2 flex items-center justify-between shadow-2xl">
        <Link href="/app" className={pathname === "/app" ? "text-white" : "text-[#7a7872]"}>
          <Home className="h-5 w-5" />
        </Link>
        <Link
          href="/app/entries"
          className={pathname === "/app/entries" ? "text-white" : "text-[#7a7872]"}
        >
          <Receipt className="h-5 w-5" />
        </Link>
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#f5f3ee] px-4 py-1.5 text-[#111111]">
          <button type="button" onClick={() => setAddOpen(true)}>
            <Plus className="h-5 w-5" />
          </button>
          <span className="h-4 w-px bg-black/20" />
          <button type="button" onClick={() => setSayOpen(true)}>
            <Mic className="h-5 w-5" />
          </button>
        </div>
        <Link
          href="/app/groups"
          className={pathname === "/app/groups" ? "text-white" : "text-[#7a7872]"}
        >
          <Users className="h-5 w-5" />
        </Link>
        <Link
          href="/app/analytics"
          className={pathname === "/app/analytics" ? "text-white" : "text-[#7a7872]"}
        >
          <BarChart3 className="h-5 w-5" />
        </Link>
      </div>

      <AddEntryModal open={addOpen} onClose={() => setAddOpen(false)} />
      <SayItModal open={sayOpen} onClose={() => setSayOpen(false)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenAdd={() => setAddOpen(true)}
        onOpenSay={() => setSayOpen(true)}
      />
    </div>
  );
}
