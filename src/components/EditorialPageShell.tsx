import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export interface EditorialSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export function EditorialPageShell({
  breadcrumb,
  title,
  mutedTitle,
  subtitle,
  anchors,
  rightSlot,
  sections,
  keepReading,
}: {
  breadcrumb: string;
  title: string;
  mutedTitle?: string;
  subtitle: string;
  anchors?: Array<{ id: string; label: string }>;
  rightSlot?: React.ReactNode;
  sections: EditorialSection[];
  keepReading?: Array<{ title: string; href: string; desc: string }>;
}) {
  return (
    <div className="min-h-screen bg-[#111111] text-[#f5f3ee]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        {/* Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs text-[#8b8984]">
              <Link href="/" className="hover:text-white">
                Home
              </Link>{" "}
              <span className="mx-1.5">/</span>
              <span className="text-[#d6d4ce]">{breadcrumb}</span>
            </div>
            <h1 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
              {title}
              {mutedTitle && (
                <>
                  <br />
                  <span className="text-[#8b8984]">{mutedTitle}</span>
                </>
              )}
            </h1>
            <p className="text-base leading-relaxed text-[#9a9892]">{subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/download"
                className="rounded-full bg-[#f5f3ee] px-5 py-2.5 text-sm font-semibold text-[#111111] hover:bg-white"
              >
                Get it on Google Play
              </Link>
              <Link
                href="/app"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-5 py-2.5 text-sm font-medium text-[#f5f3ee] hover:bg-[#242424]"
              >
                Open on web <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs text-[#8b8984]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#22c55e]" /> Free during early access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#22c55e]" /> No ads
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#f0c446]" /> No bank passwords
              </span>
            </div>
          </div>

          {rightSlot && <div className="lg:col-span-6">{rightSlot}</div>}
        </div>

        {/* Anchor pills */}
        {anchors && anchors.length > 0 && (
          <div className="flex flex-wrap gap-2 border-y border-white/[0.08] py-5">
            {anchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="rounded-full border border-white/10 bg-[#171717] px-4 py-2 text-xs text-[#d6d4ce] hover:border-white/30 hover:text-white transition-colors"
              >
                {a.label}
              </a>
            ))}
          </div>
        )}

        {/* Content sections */}
        <div className="max-w-3xl space-y-12">
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-4 scroll-mt-24">
              <h2 className="font-serif-display text-3xl sm:text-4xl text-[#f5f3ee]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#9a9892]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Keep reading */}
        {keepReading && keepReading.length > 0 && (
          <div className="border-t border-white/[0.08] pt-12 space-y-6">
            <h3 className="text-lg font-semibold text-[#f5f3ee]">Keep reading</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {keepReading.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="rounded-2xl border border-white/10 bg-[#171717] p-5 hover:border-white/25 transition-colors space-y-2"
                >
                  <div className="font-medium text-[#f5f3ee]">{card.title}</div>
                  <p className="text-xs leading-relaxed text-[#8b8984]">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
