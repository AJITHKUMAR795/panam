"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Smartphone,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  Wifi,
  EyeOff,
  Home,
  Receipt,
  Plus,
  Mic,
  Users,
  BarChart3,
  Search,
  Monitor,
  Send,
  Sparkles,
  ArrowUp,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PreviewAppModal } from "./PreviewAppModal";
import { CategoryIcon } from "./CategoryIcon";
import { PanamMark } from "./PanamLogo";
import { usePanam } from "@/lib/store";
import { parseBatchExpenses } from "@/lib/nlp";
import { getSalaryCycle, formatINR } from "@/lib/format";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import {
  ElectricityReceipt,
  TrainTicketSticker,
  RentReceiptSticker,
  BiryaniReceiptSticker,
  GroceryNotepadSticker,
  PaidGreenBadge,
} from "./ScrollReceipts";
import {
  ChaiSticker,
  BiryaniSticker,
  AutoSticker,
  TicketSticker,
  BoardingPassSticker,
  PiggyBankSticker,
  LaptopSticker,
  OrangeCatMascot,
} from "./Stickers";

interface TimelineStep {
  id: string;
  day: string;
  label: string;
  tickIndex: number;
}

const TIMELINE_STEPS: TimelineStep[] = [
  { id: "hero", day: "1", label: "Salary day", tickIndex: 0 },
  { id: "adds-up", day: "17", label: "Today", tickIndex: 14 },
  { id: "add-entry", day: "17", label: "Biryani night", tickIndex: 15 },
  { id: "say-it", day: "17", label: "The ride home", tickIndex: 16 },
  { id: "web", day: "17", label: "Later that night", tickIndex: 17 },
  { id: "salary-month", day: "17", label: "of 31", tickIndex: 18 },
  { id: "groups", day: "19", label: "Back at the flat", tickIndex: 20 },
  { id: "assistants", day: "20", label: "At your desk", tickIndex: 22 },
  { id: "recurring", day: "22", label: "A bill is due", tickIndex: 25 },
  { id: "goals", day: "25", label: "Saving", tickIndex: 28 },
  { id: "closing", day: "31", label: "Salary comes tomorrow", tickIndex: 31 },
];

const ASSISTANTS = [
  { id: "Grok", accent: "#E4E4E7", badge: "✕" },
  { id: "Gemini", accent: "#60A5FA", badge: "✦" },
  { id: "ChatGPT", accent: "#10B981", badge: "◎" },
  { id: "Claude", accent: "#F97316", badge: "✳" },
] as const;

const FAQ_ITEMS = [
  {
    q: "Is Panam free?",
    a: "Yes. Everything in Panam—including unlimited entries, salary-day cycles, recurring bills, goals, AI assistant MCP access, and shared group splits—is free during early access with no credit card required.",
  },
  {
    q: "Is there a phone app?",
    a: "Panam runs on Android 7+ and in any mobile or desktop web browser (including Safari on iPhone via Add to Home Screen). A dedicated iPhone app is coming soon.",
  },
  {
    q: "Where is my data kept, and who can see it?",
    a: "You can use Panam offline on your device without creating an account. When you sign in to sync across phone and web, your entries travel over encrypted HTTPS. We run zero third-party ad SDKs and never sell your entries.",
  },
  {
    q: "Can I enter several expenses at once?",
    a: "Yes. Tap Say it (or type in the quick bar) and enter multiple expenses in English or Hinglish—for example, “Dinner 840, auto 120” or “Chai bees rupaye, kal auto 120 from cash”. You review every parsed item before saving.",
  },
  {
    q: "Does Say it record my voice or send it anywhere?",
    a: "Panam never stores audio recordings. Voice-to-text uses your browser or device speech engine, and expense parsing runs right on your device.",
  },
  {
    q: "Can I use Panam from Claude, ChatGPT, Gemini or Grok?",
    a: "Yes. Connect your assistant once under Connected Apps using our MCP endpoint. You control read, add, edit, and delete permissions, and every write asks for confirmation first.",
  },
  {
    q: "Do my friends need Panam to split with me?",
    a: "No. You can add friends by name, track shared trips or flat expenses, and send them a pre-filled UPI payment link on WhatsApp. If they join via invite link, they can add expenses too.",
  },
  {
    q: "Can I settle shared bills with UPI?",
    a: "Yes. Panam generates a standard UPI QR code and deep link pre-filled with the exact settlement amount and payee UPI ID. You pay in GPay, PhonePe, or Paytm and record the settlement in one tap.",
  },
  {
    q: "Can I track expenses without internet?",
    a: "Yes. Entries save immediately to local storage on your device so you can log expenses on flights, metros, or road trips and sync whenever you're back online.",
  },
  {
    q: "Can my month start on salary day?",
    a: "Yes. Set any salary day from 1 to 31 (days 29–31 automatically adjust for shorter months like February). Every dashboard total, daily chart, recurring calendar, and goal plan follows your salary cycle.",
  },
];

export function LandingPage() {
  const router = useRouter();
  const { state, addEntriesBatch } = usePanam();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<TimelineStep>(TIMELINE_STEPS[0]);
  const [activeAssistant, setActiveAssistant] = useState<string>("Claude");
  const [goalSaved, setGoalSaved] = useState(66890);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [chatAdded, setChatAdded] = useState(true);

  // Interactive JS states: scroll progress, parallax, velocity, cursor glow, hero tilt, count-up
  const [scrollPct, setScrollPct] = useState(0);
  const [scrollYPos, setScrollYPos] = useState(0);
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 20 });
  const [barsVisible, setBarsVisible] = useState(false);
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });

  // Refs & deterministic 0..1 scroll-scrubbing progress for sticky chapters
  const addsUpRef = useRef<HTMLElement>(null);
  const groupsRef = useRef<HTMLElement>(null);
  const recurringRef = useRef<HTMLElement>(null);
  const privacyRef = useRef<HTMLElement>(null);

  const addsProgress = useSectionProgress(addsUpRef);
  const groupsProgress = useSectionProgress(groupsRef);
  const recProgress = useSectionProgress(recurringRef);
  const privProgress = useSectionProgress(privacyRef);
  const [visitsCount, setVisitsCount] = useState(15420);
  const [sayInput, setSayInput] = useState("Dinner 840, auto 120");
  const [saySavedFeedback, setSaySavedFeedback] = useState(false);
  const [demoSalaryDay, setDemoSalaryDay] = useState(25);
  const [assistantPrompt, setAssistantPrompt] = useState("");
  const [customAssistantReply, setCustomAssistantReply] = useState<{
    prompt: string;
    parsed: ReturnType<typeof parseBatchExpenses>;
    answer?: string;
  } | null>(null);

  const liveParsed = useMemo(
    () => parseBatchExpenses(sayInput, state.accounts, state.categories),
    [sayInput, state.accounts, state.categories]
  );

  const liveCycle = useMemo(
    () => getSalaryCycle(new Date(), demoSalaryDay),
    [demoSalaryDay]
  );

  // Animated count-up for hero visits
  useEffect(() => {
    const start = 15420;
    const target = 16756;
    const duration = 900;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVisitsCount(Math.round(start + (target - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Scroll progress bar, parallax, scroll velocity & section reveal observer
  useEffect(() => {
    let lastY = window.scrollY;
    let rafPending = false;
    let decayTimer: ReturnType<typeof setTimeout> | null = null;

    const updateScroll = () => {
      rafPending = false;
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.round((y / max) * 100)));
      setScrollYPos(y);

      const delta = Math.min(40, Math.abs(y - lastY));
      lastY = y;
      setScrollSpeed(delta);

      if (decayTimer) clearTimeout(decayTimer);
      decayTimer = setTimeout(() => setScrollSpeed(0), 140);
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "where-it-went" || entry.target.id === "adds-up") {
              setBarsVisible(true);
            }
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll(".reveal-section, #where-it-went, #adds-up").forEach((el) => {
      revealObserver.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (decayTimer) clearTimeout(decayTimer);
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const found = TIMELINE_STEPS.find((s) => s.id === visible[0].target.id);
          if (found) setActiveStep(found);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    TIMELINE_STEPS.forEach((step) => {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goalTarget = 120000;
  const plannedByNow = 55000;
  const aheadDelta = goalSaved - plannedByNow;

  // Dynamic Day rail interpolation inside Chapter 1 ("It adds up" Days 2..16 -> Day 17)
  const displayDay =
    activeStep.id === "adds-up"
      ? String(Math.min(17, Math.max(2, Math.round(2 + addsProgress * 15))))
      : activeStep.day;
  const displayLabel =
    activeStep.id === "adds-up"
      ? addsProgress < 0.2
        ? "Chai at four"
        : addsProgress < 0.38
        ? "An auto home"
        : addsProgress < 0.56
        ? "Rent on the 5th"
        : addsProgress < 0.72
        ? "Groceries"
        : "Today"
      : activeStep.label;
  const displayTick =
    activeStep.id === "adds-up"
      ? Math.round(1 + addsProgress * 13)
      : activeStep.tickIndex;

  const handleSaveSandboxToApp = () => {
    if (liveParsed.length === 0) return;
    addEntriesBatch(
      liveParsed.map((d) => ({
        type: "expense",
        amount: d.amount,
        title: d.title,
        categoryId: d.categoryId,
        merchant: d.merchant,
        accountId: d.accountId,
        date: d.date,
        note: "Added from Panam home sandbox",
      }))
    );
    setSaySavedFeedback(true);
    setTimeout(() => {
      setSaySavedFeedback(false);
      router.push("/app/entries");
    }, 600);
  };

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = assistantPrompt.trim();
    if (!q) return;
    const parsed = parseBatchExpenses(q, state.accounts, state.categories);
    let answer: string | undefined;
    if (parsed.length === 0) {
      if (q.toLowerCase().includes("goa")) {
        answer = "Your share of the Goa stay was ₹6,000, and the group still owes you ₹13,200.";
      } else if (q.toLowerCase().includes("left") || q.toLowerCase().includes("budget")) {
        answer = `You have ₹54,427 left for ${liveCycle.daysLeft} days in your ${liveCycle.label} salary cycle.`;
      } else {
        answer = `Looked up your ${liveCycle.label} ledger in Panam: ₹37,885 spent out of ₹92,312 salary.`;
      }
    }
    setCustomAssistantReply({ prompt: q, parsed, answer });
    setAssistantPrompt("");
  };

  return (
    <div
      className="relative min-h-screen bg-[#0d0d0e] text-[#f5f3ee]"
      onMouseMove={(e) => {
        setCursorPos({
          x: Math.round((e.clientX / window.innerWidth) * 100),
          y: Math.round((e.clientY / window.innerHeight) * 100),
        });
      }}
    >
      {/* Dynamic Cursor Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(249, 115, 22, 0.065), transparent 65%)`,
        }}
      />

      {/* Live Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-[#f97316] via-[#f0c446] to-[#22c55e] transition-all duration-150"
        style={{ width: `${scrollPct}%` }}
      />
      <Navbar />

      {/* Interactive Left Vertical Timeline Scrubber (Desktop xl+) */}
      <aside
        aria-label="Scroll chapter timeline"
        className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-2 select-none"
      >
        <div className="text-[11px] text-[#7a7872]">Day</div>
        <div className="font-serif-display text-4xl leading-none text-[#f5f3ee] tabular-nums">
          {displayDay}
        </div>
        <div className="my-2 flex flex-col gap-[4px]">
          {Array.from({ length: 32 }).map((_, idx) => {
            const isActive = idx === displayTick;
            const matchedStep = TIMELINE_STEPS.find((s) => s.tickIndex === idx);
            return (
              <button
                key={idx}
                type="button"
                disabled={!matchedStep}
                title={matchedStep ? `Day ${matchedStep.day}: ${matchedStep.label}` : undefined}
                onClick={() => {
                  if (!matchedStep) return;
                  document.getElementById(matchedStep.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group flex items-center gap-2 py-[1px] text-left ${
                  matchedStep ? "cursor-pointer" : "pointer-events-none"
                }`}
              >
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#f97316] shadow-[0_0_10px_rgba(249,115,22,0.7)]"
                      : matchedStep
                      ? "w-3.5 bg-white/40 group-hover:w-6 group-hover:bg-white"
                      : "w-2 bg-white/15"
                  }`}
                />
                {matchedStep && (
                  <span
                    className={`text-[10px] transition-opacity duration-200 ${
                      isActive
                        ? "opacity-100 text-[#f97316] font-medium"
                        : "opacity-0 group-hover:opacity-100 text-[#9a9892]"
                    }`}
                  >
                    {matchedStep.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="max-w-[110px] text-[11px] leading-tight text-[#8b8984]">
          {displayLabel}
        </div>
      </aside>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ================= HERO ================= */}
        <section
          id="hero"
          className="relative pt-14 pb-24 sm:pt-20 sm:pb-32 text-center flex flex-col items-center bg-grid-subtle rounded-b-[48px]"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[560px] rounded-full bg-gradient-to-b from-[#f97316]/15 via-[#f0c446]/10 to-transparent blur-3xl"
          />

          {/* Interactive 3D Mouse-Tilt Neo Emblem + Salary Notification */}
          <div
            className="relative mb-8 flex items-center justify-center perspective-[900px]"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setHeroTilt({ rx: -y * 22, ry: x * 22 });
            }}
            onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="relative h-44 w-44 flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `translateY(${Math.min(40, scrollYPos * 0.08)}px) rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg) scale(${Math.max(0.9, 1 - scrollYPos * 0.00025)})`,
              }}
            >
              <div className="absolute inset-2 rounded-[36px] bg-gradient-to-tr from-[#f97316]/30 via-[#f0c446]/20 to-[#22c55e]/20 blur-2xl" />
              <div className="relative h-36 w-36 rounded-[36px] border border-white/15 bg-[#151517]/90 p-5 shadow-[0_28px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl flex items-center justify-center">
                <PanamMark size="xl" className="!h-24 !w-24" />
              </div>

              {/* Floating cream salary alert with counter-parallax */}
              <div
                className="absolute -right-14 sm:-right-20 top-1 rounded-2xl bg-[#F5F1E8] px-4 py-3 text-left text-[#111111] shadow-2xl border border-white/60 animate-float-slow"
                style={{
                  transform: `translateY(${Math.max(-28, -scrollYPos * 0.06)}px)`,
                }}
              >
                <div className="flex justify-center text-[#7a756c] mb-0.5">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <div className="text-[13px] font-bold tracking-tight tabular-nums whitespace-nowrap">
                  ₹92,312 credited
                </div>
                <div className="text-center text-[11px] text-[#7a756c]">Salary</div>
              </div>
            </div>
          </div>

          {/* Preview trigger + animated visits counter */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-5 text-xs text-[#9a9892]">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[#f5f3ee] hover:bg-white/[0.1] transition-colors cursor-pointer"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#f97316]" />
              Preview the app
            </button>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              <strong className="text-[#f5f3ee] tabular-nums">
                {visitsCount.toLocaleString("en-IN")}+
              </strong>{" "}
              website visits
            </span>
          </div>

          <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.95] tracking-tight text-[#f5f3ee] max-w-3xl">
            Every rupee,
            <br />
            yours and shared.
          </h1>

          <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#9a9892]">
            An ad-free expense tracker for India. See where your money goes,
            split bills, and settle up with UPI.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ee] px-6 py-3 text-sm font-semibold text-[#111111] hover:bg-white transition-colors shadow-lg"
            >
              Get it on Google Play
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1b1b1b] px-6 py-3 text-sm font-medium text-[#f5f3ee] hover:bg-[#242424] transition-colors"
            >
              Get started on web <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Works with */}
          <a
            href="#assistants"
            className="mt-10 inline-flex items-center gap-3 text-xs text-[#8b8984] hover:text-[#f5f3ee] transition-colors"
          >
            <span>Works with</span>
            <span className="inline-flex items-center gap-2.5 text-sm text-[#d6d4ce]">
              <span title="Claude">✳</span>
              <span title="ChatGPT">◎</span>
              <span title="Gemini">✦</span>
              <span title="Grok">✕</span>
            </span>
          </a>
        </section>

        {/* ================= SCROLL-VELOCITY FEATURE TICKER ================= */}
        <div className="relative overflow-hidden border-y border-white/[0.07] py-4 my-4">
          <div
            className="flex w-max items-center gap-8 whitespace-nowrap animate-marquee text-xs font-medium tracking-wide text-[#8b8984]"
            style={{
              transform: `skewX(${Math.min(6, scrollSpeed * 0.18)}deg)`,
              transition: "transform 0.2s ease-out",
            }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8">
                <span className="text-[#f5f3ee]">Salary-day cycles</span>
                <span className="text-[#f97316]">●</span>
                <span>Hinglish “Say it” voice parser</span>
                <span className="text-[#f0c446]">●</span>
                <span className="text-[#f5f3ee]">UPI QR bill splitting</span>
                <span className="text-[#22c55e]">●</span>
                <span>Zomato · Swiggy · Metro · Kirana</span>
                <span className="text-[#f97316]">●</span>
                <span className="text-[#f5f3ee]">Claude &amp; ChatGPT MCP</span>
                <span className="text-[#f0c446]">●</span>
                <span>Zero ads · Offline first</span>
                <span className="text-[#22c55e]">●</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CHAPTER 1 (STICKY SCROLL STAGE): IT ADDS UP -> PANAM SORTS IT ================= */}
        <section
          id="adds-up"
          ref={addsUpRef}
          className="relative min-h-[210vh] py-16 sm:py-20"
        >
          <div className="sticky top-20 min-h-[78vh] flex flex-col justify-center overflow-hidden">
            {/* Phase A (p < 0.56): "It adds up." centered + piling receipts */}
            <div
              className="text-center space-y-3 transition-all duration-300"
              style={{
                opacity: addsProgress < 0.56 ? 1 : Math.max(0, 1 - (addsProgress - 0.56) * 6),
                transform: `translateY(${addsProgress < 0.56 ? 0 : -24}px)`,
                pointerEvents: addsProgress < 0.56 ? "auto" : "none",
              }}
            >
              <div className="inline-flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Days 2 to 16</span>
                <span className="text-[#f5f3ee]">The first two weeks</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-7xl leading-[0.95]">
                It adds up.
              </h2>
              <p className="text-sm sm:text-base text-[#9a9892]">
                Chai at four. An auto home. Rent on the 5th.
              </p>
            </div>

            {/* Receipt & Sticker Pile-Up Stage */}
            <div className="relative mt-6 min-h-[420px] flex items-center justify-center">
              {/* Piled receipts appearing sequentially from p=0.05..0.52 and tucking behind phone at p=0.58..0.85 */}
              {[
                { thr: 0.05, pos: "-translate-x-52 translate-y-12", comp: <ElectricityReceipt /> },
                { thr: 0.12, pos: "-translate-x-8 -translate-y-14", comp: <BoardingPassSticker /> },
                { thr: 0.19, pos: "-translate-x-16 translate-y-8", comp: <TrainTicketSticker /> },
                { thr: 0.26, pos: "translate-x-48 translate-y-10", comp: <RentReceiptSticker /> },
                { thr: 0.33, pos: "-translate-x-36 translate-y-2", comp: <BiryaniReceiptSticker /> },
                { thr: 0.40, pos: "translate-x-16 -translate-y-2", comp: <GroceryNotepadSticker /> },
                { thr: 0.46, pos: "-translate-x-64 translate-y-16", comp: <ChaiSticker /> },
                { thr: 0.50, pos: "translate-x-44 -translate-y-6", comp: <TicketSticker /> },
                { thr: 0.53, pos: "translate-x-64 translate-y-16", comp: <AutoSticker className="w-28 h-24" /> },
              ].map((item, idx) => {
                const entered = addsProgress >= item.thr;
                const tucked = addsProgress >= 0.62;
                return (
                  <div
                    key={idx}
                    className={`hidden md:block absolute transition-all duration-500 ease-out ${item.pos}`}
                    style={{
                      opacity: tucked ? 0 : entered ? 1 : 0,
                      transform: tucked
                        ? "scale(0.55) translateY(30px)"
                        : entered
                        ? "scale(1) translateY(0px)"
                        : "scale(0.8) translateY(60px)",
                    }}
                  >
                    {item.comp}
                  </div>
                );
              })}

              {/* Phase B (p >= 0.54): iPhone glides up + "Panam sorts it." + ₹37,885 */}
              <div
                className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 transition-all duration-500 ease-out"
                style={{
                  opacity: addsProgress >= 0.5 ? Math.min(1, (addsProgress - 0.48) * 3.5) : 0,
                  transform: `translateY(${Math.max(0, (0.64 - addsProgress) * 140)}px) scale(${Math.min(1, 0.88 + Math.max(0, addsProgress - 0.45) * 0.25)})`,
                }}
              >
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                    <span className="h-px w-6 bg-white/30" />
                    <span>Day 17</span>
                    <span className="text-[#f5f3ee]">Today</span>
                  </div>
                  <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                    Panam sorts it.
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#9a9892]">
                    Every bill lands in your salary month. One number tells you
                    where you stand.
                  </p>
                </div>

                {/* Center Phone */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-[290px] rounded-[42px] border-[3.5px] border-[#2d2d2d] bg-[#121214] p-3.5 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center justify-between px-3 pb-2 text-[10px] text-[#d6d4ce]">
                      <span>9:41</span>
                      <div className="h-4 w-20 rounded-full bg-black" />
                      <span>5G</span>
                    </div>
                    <div className="space-y-3 px-1">
                      <div className="flex items-center justify-between text-[11px] text-[#8b8984]">
                        <span>
                          Balance <strong className="text-white">₹1,56,125</strong>
                        </span>
                        <EyeOff className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <div className="text-[11px] text-[#8b8984]">Spent in October ⌄</div>
                        <div className="text-3xl font-bold tabular-nums">₹37,885</div>
                        <div className="text-[10px] text-[#22c55e]">
                          ₹2,115 less than this point last month
                        </div>
                      </div>
                      <div className="flex items-end gap-1 h-16">
                        {[10, 14, 8, 12, 8, 10, 8, 16, 76, 12, 14, 15, 68, 12, 6, 5, 5, 5, 5].map(
                          (h, i) => (
                            <div
                              key={i}
                              className={`flex-1 rounded-full transition-all duration-700 ${
                                i === 13 ? "bg-[#f97316]" : i < 13 ? "bg-[#f5f3ee]" : "bg-white/15"
                              }`}
                              style={{
                                height: addsProgress > 0.55 || barsVisible ? `${h}%` : "6%",
                                transitionDelay: `${i * 22}ms`,
                              }}
                            />
                          )
                        )}
                      </div>
                      <div className="rounded-2xl bg-[#1b1b1e] p-3 space-y-2.5 border border-white/[0.06]">
                        <div className="grid grid-cols-2 text-[11px]">
                          <div>
                            <div className="text-[#8b8984]">Money in</div>
                            <div className="font-semibold tabular-nums">₹92,312</div>
                          </div>
                          <div>
                            <div className="text-[#8b8984]">Left for 15 days</div>
                            <div className="font-semibold tabular-nums">₹54,427</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-[#f5f3ee] px-2.5 py-2 text-[#111111]">
                          <div className="flex items-center gap-2">
                            <span className="h-6 w-6 rounded-md bg-blue-600 text-white inline-flex items-center justify-center">
                              <Wifi className="h-3.5 w-3.5" />
                            </span>
                            <div>
                              <div className="text-[11px] font-semibold">Did you pay Wi-Fi?</div>
                              <div className="text-[9px] text-[#555]">₹799, due today</div>
                            </div>
                          </div>
                          <span className="text-xs">&rsaquo;</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#d6d4ce]">Index fund SIP</span>
                          <span className="tabular-nums">₹25,000</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#d6d4ce]">Netflix</span>
                          <span className="tabular-nums">₹649</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 text-left lg:pl-6">
                  <div className="text-4xl sm:text-5xl font-bold tracking-tight text-[#7a7872] tabular-nums">
                    ₹{Math.round(18000 + 19885 * Math.min(1, Math.max(0, (addsProgress - 0.5) * 3))).toLocaleString("en-IN")}
                  </div>
                  <div className="mt-1 text-sm text-[#8b8984]">
                    out since salary day
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 2: ADD IT IN SECONDS ================= */}
        <section id="add-entry" className="py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[290px] rounded-[42px] border-[3.5px] border-[#2d2d2d] bg-[#121212] p-3.5 shadow-2xl space-y-3">
                <div className="flex items-center justify-between px-2 text-[11px]">
                  <span className="text-[#8b8984]">✕</span>
                  <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[10px]">
                    <span className="rounded-full bg-[#f5f3ee] px-2.5 py-0.5 text-[#111111] font-medium">
                      Expense
                    </span>
                    <span className="px-2.5 py-0.5 text-[#8b8984]">Income</span>
                    <span className="px-2.5 py-0.5 text-[#8b8984]">Transfer</span>
                  </div>
                  <span className="w-4" />
                </div>
                <div className="text-center py-2">
                  <div className="text-4xl font-bold tabular-nums">
                    ₹486<span className="inline-block w-0.5 h-8 bg-[#f97316] ml-0.5 align-middle" />
                  </div>
                  <div className="text-[11px] text-[#8b8984] mt-0.5">Food, Zomato ⌄</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] py-1.5 text-center text-xs text-[#d6d4ce]">
                  Biryani night
                </div>
                <div className="rounded-2xl bg-[#1a1a1a] p-2.5 space-y-2 border border-white/[0.06]">
                  <div className="grid grid-cols-4 gap-1 text-center text-[10px] text-[#8b8984]">
                    <div className="flex flex-col items-center gap-1">
                      <CategoryIcon iconName="UtensilsCrossed" brand="Zomato" size="sm" />
                      <span className="text-white">Zomato</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <CategoryIcon iconName="Coffee" color="#F97316" size="sm" />
                      <span>Food</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <CategoryIcon iconName="ShoppingCart" color="#22C55E" size="sm" />
                      <span>Groceries</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <CategoryIcon iconName="ShoppingBag" color="#EC4899" size="sm" />
                      <span>Shopping</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    <div className="rounded-full bg-white/[0.07] py-1 text-center">🏛 Everyday</div>
                    <div className="rounded-full bg-white/[0.07] py-1 text-center">📅 Today</div>
                  </div>
                  <div className="grid grid-cols-4 gap-1 text-xs">
                    {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ".", "0", "⌫", "+"].map(
                      (k) => (
                        <div
                          key={k}
                          className="h-8 rounded-lg bg-white/[0.07] flex items-center justify-center"
                        >
                          {k}
                        </div>
                      )
                    )}
                  </div>
                  <div className="rounded-full bg-[#f5f3ee] py-2 text-center text-xs font-semibold text-[#111111]">
                    Save ₹486
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 17</span>
                <span className="text-[#f5f3ee]">Biryani night</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                Add it in seconds.
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#9a9892]">
                Type the amount, tap a category, done. Your usual spots—Swiggy,
                Zomato, Metro, Kirana—are already in the list, with a built-in
                calculator when you need to split or add tax.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Zomato", "Swiggy", "Uber", "Rapido", "Blinkit", "Netflix", "JioHotstar"].map(
                  (brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#d6d4ce]"
                    >
                      {brand}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 3: ONE SENTENCE, TWO ENTRIES ================= */}
        <section id="say-it" className="reveal-section py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 17</span>
                <span className="text-[#f5f3ee]">The ride home · Live JS Sandbox</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                One sentence, two entries.
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#9a9892]">
                “Dinner 840, auto 120.” Say it or type it, even in Hinglish.
                Try typing your own sentence right inside the phone preview.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Dinner 840, auto 120",
                  "Chai bees rupaye, kal metro 60 from cash",
                  "Swiggy 486, kirana 650",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSayInput(preset)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      sayInput === preset
                        ? "border-[#f97316] bg-[#f97316]/15 text-[#f5f3ee]"
                        : "border-white/10 bg-white/[0.03] text-[#9a9892] hover:text-white"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-6 pt-2">
                <BiryaniSticker className="w-28 h-24" />
                <AutoSticker className="w-28 h-24" />
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[305px] rounded-[42px] border-[3.5px] border-[#2d2d2d] bg-[#121214] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.75)] space-y-4">
                <div className="flex items-center justify-between text-xs text-[#8b8984]">
                  <span className="inline-flex items-center gap-1 text-[#f97316]">
                    <Sparkles className="h-3 w-3" /> Live
                  </span>
                  <span className="text-[#f5f3ee] font-medium">Review entries</span>
                  <button
                    type="button"
                    onClick={() => setSayInput("Dinner 840, auto 120")}
                    className="hover:text-white cursor-pointer"
                    title="Reset sample"
                  >
                    ↻
                  </button>
                </div>
                <div>
                  <label className="text-[11px] text-[#8b8984] block mb-1">
                    Type in English or Hinglish
                  </label>
                  <input
                    type="text"
                    value={sayInput}
                    onChange={(e) => setSayInput(e.target.value)}
                    placeholder="e.g. Chai 20, auto 120"
                    className="w-full rounded-xl border border-white/15 bg-[#1b1b1e] px-3 py-2 text-sm text-[#f5f3ee] focus:border-[#f97316] focus:outline-none"
                  />
                </div>
                <div className="rounded-2xl bg-[#1a1a1d] p-3.5 border border-white/[0.06] space-y-3 min-h-[140px]">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">
                      Found {liveParsed.length}{" "}
                      {liveParsed.length === 1 ? "entry" : "entries"}
                    </div>
                    <div className="text-[10px] text-[#22c55e]">Parsed live</div>
                  </div>
                  {liveParsed.length === 0 ? (
                    <div className="py-4 text-center text-xs text-[#8b8984]">
                      Add an amount like &ldquo;Chai 20&rdquo; to preview…
                    </div>
                  ) : (
                    liveParsed.slice(0, 4).map((item) => {
                      const cat = state.categories.find((c) => c.id === item.categoryId);
                      const acc = state.accounts.find((a) => a.id === item.accountId);
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CategoryIcon
                              iconName={cat?.icon ?? "Receipt"}
                              color={cat?.color}
                              brand={item.merchant || cat?.brand}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <div className="font-medium truncate">{item.title}</div>
                              <div className="text-[10px] text-[#8b8984] truncate">
                                {cat?.name ?? "Other"} · {acc?.name ?? "Everyday"}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="tabular-nums font-medium">
                              ₹{item.amount.toLocaleString("en-IN")}
                            </span>
                            <span className="h-4 w-4 rounded-full bg-[#f5f3ee] text-[#111111] inline-flex items-center justify-center">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div>
                    <div className="text-lg font-bold tabular-nums">
                      ₹
                      {liveParsed
                        .reduce((s, i) => s + i.amount, 0)
                        .toLocaleString("en-IN")}
                    </div>
                    <div className="text-[10px] text-[#8b8984]">
                      {liveParsed.length}{" "}
                      {liveParsed.length === 1 ? "expense" : "expenses"}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={liveParsed.length === 0}
                    onClick={handleSaveSandboxToApp}
                    className="rounded-full bg-[#f97316] px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#fb923c] disabled:opacity-40 cursor-pointer"
                  >
                    {saySavedFeedback ? "Saved! Opening…" : "Save to Web App ✓"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 4: ONE ACCOUNT ON PHONE AND WEB ================= */}
        <section id="web" className="py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 17</span>
                <span className="text-[#f5f3ee]">Later that night</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                One account on phone and web.
              </h2>
              <p className="text-sm leading-relaxed text-[#9a9892]">
                Log expenses offline on Android. When you reconnect, your entries
                sync to your Panam account and show up on the web.
              </p>
              <div className="border-t border-white/10 pt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#9a9892]">
                    <Smartphone className="h-3.5 w-3.5" /> On the phone
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#22c55e] font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    Synced
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#9a9892]">
                    <Monitor className="h-3.5 w-3.5" /> On the web
                  </span>
                  <span className="text-[#f5f3ee] tabular-nums">
                    <strong>₹37,885</strong>{" "}
                    <span className="text-[#8b8984]">out since salary day</span>
                  </span>
                </div>
              </div>
            </div>

            {/* MacBook + Overlapping Phone */}
            <div className="lg:col-span-8 relative">
              <div className="rounded-2xl border border-white/15 bg-[#151515] shadow-2xl overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center justify-between bg-[#1c1c1c] px-4 py-2 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="rounded-md bg-black/40 px-10 py-1 text-[11px] text-[#8b8984]">
                    🔒 panam.app
                  </div>
                  <div className="w-10" />
                </div>

                {/* Web dashboard preview */}
                <div className="grid grid-cols-12 bg-[#111111] min-h-[340px]">
                  {/* Left icon rail */}
                  <div className="col-span-1 border-r border-white/[0.07] py-4 flex flex-col items-center gap-3 text-[#7a7872]">
                    <span className="h-6 w-6 rounded-md bg-[#f5f3ee] text-[#111111] text-xs font-bold inline-flex items-center justify-center">
                      ₹
                    </span>
                    <span className="h-7 w-7 rounded-full bg-white text-[#111111] inline-flex items-center justify-center">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <Mic className="h-3.5 w-3.5" />
                    <Home className="h-3.5 w-3.5 text-white" />
                    <Receipt className="h-3.5 w-3.5" />
                    <Users className="h-3.5 w-3.5" />
                    <BarChart3 className="h-3.5 w-3.5" />
                  </div>

                  {/* Center column */}
                  <div className="col-span-11 sm:col-span-7 p-4 space-y-4">
                    <div className="flex items-center gap-2 rounded-full bg-[#1a1a1a] px-3 py-1.5 text-xs text-[#7a7872] border border-white/[0.06]">
                      <Search className="h-3.5 w-3.5" /> Search
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span>Index fund SIP</span>
                        <span className="tabular-nums">₹25,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Netflix</span>
                        <span className="tabular-nums">₹649</span>
                      </div>
                    </div>
                    <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                      <div className="flex items-center justify-between text-xs text-[#8b8984]">
                        <span className="font-medium text-[#f5f3ee]">Recent entries</span>
                        <span>See all</span>
                      </div>
                      <div className="rounded-xl border border-white/25 bg-[#1a1a1a] p-2.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <CategoryIcon iconName="UtensilsCrossed" brand="Zomato" size="sm" />
                          <div>
                            <div className="font-medium">Biryani night</div>
                            <div className="text-[10px] text-[#8b8984]">Zomato · Food · Everyday</div>
                          </div>
                        </div>
                        <span className="text-[#f87171] tabular-nums">−₹486</span>
                      </div>
                      <div className="px-2.5 py-1 flex items-center justify-between text-xs">
                        <span>Cold coffee</span>
                        <span className="text-[#f87171] tabular-nums">−₹310</span>
                      </div>
                      <div className="px-2.5 py-1 flex items-center justify-between text-xs">
                        <span>Beachside stay</span>
                        <span className="text-[#f87171] tabular-nums">−₹24,000</span>
                      </div>
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="hidden sm:block sm:col-span-4 border-l border-white/[0.07] p-4 space-y-4 text-xs">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#8b8984]">Rainy day</span>
                        <span className="tabular-nums">₹5,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8b8984]">Coral card</span>
                        <span className="tabular-nums">−₹2,543</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8b8984]">Index fund</span>
                        <span className="tabular-nums">₹1,35,000</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/[0.06] space-y-2">
                      <div className="font-medium">Spending</div>
                      <div className="text-lg font-bold tabular-nums">₹37,885</div>
                      <div className="text-[10px] text-[#8b8984]">Rent 48% · Food 23% · Travel 16%</div>
                    </div>
                    <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
                      <div className="flex justify-between">
                        <span>New laptop</span>
                        <span>55%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div className="h-full w-[55%] rounded-full bg-[#f5f3ee]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f97316] hover:underline"
                >
                  Open full web dashboard <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 5: SALARY MONTH & WHERE IT WENT ================= */}
        <section id="salary-month" className="reveal-section py-24 sm:py-32 space-y-20">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2 text-xs text-[#8b8984]">
              <span className="h-px w-6 bg-white/30" />
              <span>Day {liveCycle.elapsedDays} of {liveCycle.totalDays}</span>
              <span className="text-[#f5f3ee]">{liveCycle.daysLeft} days to go</span>
            </div>
            <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
              Your month starts on salary day.
            </h2>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#9a9892]">
              Pick your payday below—your cycle runs{" "}
              <strong className="text-[#f5f3ee]">{liveCycle.label}</strong>, and every
              chart, bill, and daily allowance recalculates automatically.
            </p>

            {/* Interactive Salary Day Selector */}
            <div className="glass-card rounded-2xl p-4 max-w-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#8b8984]">Try your salary day:</span>
                <div className="flex items-center gap-1.5">
                  {[1, 7, 10, 25].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setDemoSalaryDay(day)}
                      className={`rounded-full px-3 py-1 font-medium cursor-pointer transition-colors ${
                        demoSalaryDay === day
                          ? "bg-[#f97316] text-[#111111]"
                          : "bg-white/5 text-[#d6d4ce] hover:bg-white/10"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={31}
                value={demoSalaryDay}
                onChange={(e) => setDemoSalaryDay(Number(e.target.value))}
                className="w-full accent-[#f97316] cursor-pointer"
                aria-label="Select salary day"
              />
              <div className="flex items-center justify-between text-xs text-[#9a9892]">
                <span>Active cycle: <strong className="text-[#f5f3ee]">{liveCycle.label}</strong></span>
                <span className="tabular-nums text-[#22c55e]">
                  Safe daily budget: {formatINR(Math.round(54427 / Math.max(1, liveCycle.daysLeft)))}/day
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
              <div>
                <div className="text-xs text-[#8b8984]">In</div>
                <div className="text-2xl font-bold tabular-nums text-[#22c55e]">₹92,312</div>
              </div>
              <div>
                <div className="text-xs text-[#8b8984]">Out</div>
                <div className="text-2xl font-bold tabular-nums">₹37,885</div>
              </div>
              <div>
                <div className="text-xs text-[#8b8984]">Left over</div>
                <div className="text-2xl font-bold tabular-nums text-[#f5f3ee]">₹54,427</div>
              </div>
            </div>
            {/* 31-Day Circle Track (matching video 00:40) */}
            <div className="pt-4 space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-1.5 flex-wrap">
                {Array.from({ length: liveCycle.totalDays }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const passed = dayNum <= liveCycle.elapsedDays;
                  const isToday = dayNum === liveCycle.elapsedDays;
                  return (
                    <div key={dayNum} className="relative flex flex-col items-center">
                      {isToday && (
                        <span className="absolute -top-6 rounded-md bg-white/15 px-1.5 py-0.5 text-[9px] font-medium text-[#f5f3ee] whitespace-nowrap">
                          Today
                        </span>
                      )}
                      <span
                        className={`h-3.5 w-3.5 rounded-full transition-all duration-500 ${
                          isToday
                            ? "bg-[#f97316] ring-4 ring-[#f97316]/25 scale-110"
                            : passed
                            ? "bg-[#f5f3ee]"
                            : "bg-white/15"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[11px] text-[#8b8984]">
                <span>Day {demoSalaryDay} · Salary day</span>
                <span className="text-[#f5f3ee] font-medium">
                  Today (Day {liveCycle.elapsedDays} of {liveCycle.totalDays})
                </span>
                <span>Next payday</span>
              </div>
            </div>
          </div>

          <div id="where-it-went" className="max-w-3xl space-y-5 border-t border-white/[0.08] pt-14 relative">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-serif-display text-4xl sm:text-5xl">
                Rent took almost half.
              </h3>
              <div className="hidden sm:block scale-75 -my-4">
                <RentReceiptSticker />
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: "Rent", amount: "₹18,000", pct: 48, color: "#f97316" },
                { label: "Food", amount: "₹8,850", pct: 23, color: "#f5f3ee" },
                { label: "Everything else", amount: "₹11,035", pct: 29, color: "#6c6a65" },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#f5f3ee] font-medium">{bar.label}</span>
                    <span className="tabular-nums text-[#9a9892]">
                      <strong className="text-[#f5f3ee]">{bar.amount}</strong> ({bar.pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: barsVisible ? `${bar.pct}%` : "0%",
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 6: GROUPS & UPI SETTLE UP ================= */}
        <section id="groups" ref={groupsRef} className="reveal-section py-24 sm:py-32 space-y-16">
          {/* Split math showcase */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div>
                <div className="text-xs text-[#8b8984]">You paid for the stay</div>
                <div className="text-3xl sm:text-5xl font-bold tabular-nums">₹24,000</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-[#8b8984]">Split four ways</div>
                <div className="text-3xl sm:text-5xl font-bold text-[#8b8984]">÷ 4</div>
              </div>
              <div>
                <div className="text-xs text-[#8b8984]">Your month shows</div>
                <div className="text-3xl sm:text-5xl font-bold tabular-nums text-[#f97316]">
                  ₹{Math.round(5200 + 800 * Math.min(1, groupsProgress * 2.2)).toLocaleString("en-IN")}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#9a9892]">
              The other ₹18,000 is owed to you, and the group keeps count.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 19</span>
                <span className="text-[#f5f3ee]">Back at the flat</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                Settle up with UPI.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#9a9892]">
                See who to pay and how much. Send the money from your UPI app,
                then record the payment in Panam. Remind friends on WhatsApp even
                if they haven&apos;t installed the app yet.
              </p>
              <Link
                href="/app/groups"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ee] px-5 py-2.5 text-xs font-semibold text-[#111111] hover:bg-white"
              >
                Try group splits in web app <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Goa trip card */}
              <div className="rounded-3xl border border-white/10 bg-[#151515] p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-white/10 inline-flex items-center justify-center text-lg">
                    🏝️
                  </span>
                  <div>
                    <div className="font-semibold">Goa trip</div>
                    <div className="text-[11px] text-[#8b8984]">Trip · Day 5 of 6</div>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8b8984]">You get back</div>
                  <div className="text-3xl font-bold text-[#22c55e] tabular-nums">
                    ₹13,200
                  </div>
                  <div className="text-[11px] text-[#8b8984] mt-0.5">
                    from Mia ₹4,400 · Dev ₹4,400 · +1 more
                  </div>
                </div>
                <div className="space-y-2 border-t border-white/[0.08] pt-3 text-xs">
                  <div className="flex justify-between">
                    <span>Beachside stay</span>
                    <span className="text-[#22c55e] tabular-nums">lent ₹18,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Scooter rental</span>
                    <span className="text-[#f87171] tabular-nums">borrowed ₹1,600</span>
                  </div>
                </div>
              </div>

              {/* Flat 402 card with scroll-popped Paid badge */}
              <div className="relative rounded-3xl border border-white/10 bg-[#151517] p-5 space-y-4">
                <div
                  className="absolute -right-3 -bottom-4 z-10 transition-all duration-500 ease-out"
                  style={{
                    opacity: groupsProgress > 0.2 ? 1 : 0,
                    transform:
                      groupsProgress > 0.2
                        ? "scale(1) rotate(-4deg)"
                        : "scale(0.6) translateY(16px)",
                  }}
                >
                  <PaidGreenBadge amount="₹1,350" />
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-white/10 inline-flex items-center justify-center text-lg">
                    🏠
                  </span>
                  <div>
                    <div className="font-semibold">Flat 402</div>
                    <div className="text-[11px] text-[#8b8984]">Flatmates</div>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8b8984]">You owe</div>
                  <div className="text-3xl font-bold text-[#f87171] tabular-nums">
                    ₹1,350
                  </div>
                  <div className="text-[11px] text-[#8b8984] mt-0.5">to Priya</div>
                </div>
                <div className="space-y-2 pt-2">
                  <Link
                    href="/app/groups"
                    className="block w-full rounded-full bg-[#f5f3ee] py-2.5 text-center text-xs font-semibold text-[#111111]"
                  >
                    Pay ₹1,350 with UPI
                  </Link>
                  <div className="rounded-full border border-white/15 py-2 text-center text-xs text-[#9a9892]">
                    Record payment
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 7: AI ASSISTANTS (MCP) ================= */}
        <section id="assistants" className="py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 20</span>
                <span className="text-[#f5f3ee]">At your desk</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                Say it to {activeAssistant}.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#9a9892] max-w-md">
                Connect the assistant you already use, once. Then type “chai 20,
                auto 120” in that chat, or ask what Goa cost you. Panam keeps the
                books.
              </p>

              {/* Switcher pills */}
              <div className="flex flex-wrap gap-2">
                {ASSISTANTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setActiveAssistant(a.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      activeAssistant === a.id
                        ? "border-white/40 bg-[#1e1e1e] text-[#f5f3ee]"
                        : "border-white/10 bg-transparent text-[#8b8984] hover:text-white"
                    }`}
                  >
                    <span style={{ color: a.accent }}>{a.badge}</span>
                    {a.id}
                  </button>
                ))}
              </div>

              <div className="flex items-end gap-6 pt-2">
                <ChaiSticker />
                <div className="space-y-1.5 text-xs text-[#9a9892]">
                  <div><strong className="text-[#f5f3ee]">It asks first</strong> — confirm before anything writes.</div>
                  <div><strong className="text-[#f5f3ee]">You set what it can do</strong> — read, add, edit, or delete.</div>
                  <div><strong className="text-[#f5f3ee]">You&apos;ll always know</strong> — full activity log in settings.</div>
                </div>
              </div>

              <Link
                href="/settings/connected-apps"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[#f5f3ee] hover:bg-white/[0.1]"
              >
                Connect an assistant <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Assistant Chat Window */}
            <div className="lg:col-span-6 relative">
              <div className="hidden sm:block absolute -right-4 -top-10 z-0">
                <BoardingPassSticker />
              </div>
              <div className="relative z-10 rounded-3xl border border-white/15 bg-[#171717] p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span
                      style={{
                        color: ASSISTANTS.find((a) => a.id === activeAssistant)?.accent,
                      }}
                    >
                      {ASSISTANTS.find((a) => a.id === activeAssistant)?.badge}
                    </span>
                    {activeAssistant}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#22c55e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    Panam connected
                  </span>
                </div>

                <div className="flex justify-end">
                  <div className="rounded-2xl bg-[#27272a] px-4 py-2 text-xs text-[#f5f3ee]">
                    chai 20, auto 120 from cash
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1e1e1e] p-4 space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-[#9a9892]">
                    <span className="h-5 w-5 rounded bg-[#f5f3ee] text-[#111111] font-bold inline-flex items-center justify-center text-[10px]">
                      ₹
                    </span>
                    <span>
                      <strong className="text-[#f5f3ee]">Panam</strong> wants to add 2 entries
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/[0.06] pt-2">
                    <span>Chai <span className="text-[#8b8984]">Food · Cash</span></span>
                    <span className="tabular-nums">−₹20</span>
                  </div>
                  <div className="flex justify-between border-t border-white/[0.06] pt-2">
                    <span>Auto <span className="text-[#8b8984]">Transport · Cash</span></span>
                    <span className="tabular-nums">−₹120</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChatAdded(!chatAdded)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f3ee] px-4 py-1.5 text-xs font-semibold text-[#111111] cursor-pointer"
                  >
                    {chatAdded ? "✓ Added" : "Approve & add"}
                  </button>
                </div>

                <div className="text-xs text-[#d6d4ce]">
                  Added both, ₹140 from Cash today.
                </div>

                <div className="flex justify-end">
                  <div className="rounded-2xl bg-[#27272a] px-4 py-2 text-xs text-[#f5f3ee]">
                    what did Goa cost me?
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="inline-flex items-center gap-1.5 text-[#8b8984]">
                    <span className="h-4 w-4 rounded bg-[#f5f3ee] text-[#111111] font-bold inline-flex items-center justify-center text-[9px]">
                      ₹
                    </span>
                    Looked up Goa trip in Panam
                  </div>
                  <p className="text-[#d6d4ce]">
                    Your share of the stay was <strong className="text-white">₹6,000</strong>, and the group still owes you{" "}
                    <strong className="text-[#22c55e]">₹13,200</strong>.
                  </p>
                </div>

                {customAssistantReply && (
                  <div className="space-y-2.5 border-t border-white/[0.08] pt-3">
                    <div className="flex justify-end">
                      <div className="rounded-2xl bg-[#27272a] px-4 py-2 text-xs text-[#f5f3ee]">
                        {customAssistantReply.prompt}
                      </div>
                    </div>
                    {customAssistantReply.parsed.length > 0 ? (
                      <div className="rounded-2xl border border-[#f97316]/30 bg-[#1e1e22] p-3 text-xs space-y-2">
                        <div className="text-[#f97316] font-medium">
                          Panam parsed {customAssistantReply.parsed.length} entries:
                        </div>
                        {customAssistantReply.parsed.map((p) => (
                          <div key={p.id} className="flex justify-between">
                            <span>{p.title}</span>
                            <span className="tabular-nums">−₹{p.amount}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-xs text-[#d6d4ce]">
                        {customAssistantReply.answer}
                      </div>
                    )}
                  </div>
                )}

                <form
                  onSubmit={handleAssistantSubmit}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-[#111113] px-3.5 py-1.5"
                >
                  <input
                    type="text"
                    value={assistantPrompt}
                    onChange={(e) => setAssistantPrompt(e.target.value)}
                    placeholder={`Ask ${activeAssistant} (e.g. "samosa 40" or "how much left?")`}
                    className="flex-1 bg-transparent text-xs text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-7 w-7 rounded-full bg-[#f97316] text-[#111111] inline-flex items-center justify-center cursor-pointer hover:bg-[#fb923c]"
                    aria-label="Send prompt"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 8 (STICKY SCROLL): RECURRING BILLS & CALENDAR STAMP ================= */}
        <section id="recurring" ref={recurringRef} className="relative min-h-[165vh] py-20">
          <div className="sticky top-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[295px] rounded-[42px] border-[3.5px] border-[#2d2d2d] bg-[#121214] p-4 shadow-2xl space-y-3">
                {recProgress < 0.72 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] text-[#8b8984]">
                      <span>Balance ₹1,55,326</span>
                      <span>9:41</span>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8b8984]">Spent in October</div>
                      <div className="text-3xl font-bold tabular-nums">
                        {recProgress >= 0.45 ? "₹39,333" : "₹38,684"}
                      </div>
                    </div>
                    <div className="relative rounded-2xl bg-[#f5f3ee] p-4 text-[#111111] space-y-3 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#666]">Did you pay?</span>
                        <span className="h-7 w-7 rounded-lg bg-[#141414] text-[#E50914] font-black inline-flex items-center justify-center text-xs">
                          N
                        </span>
                      </div>
                      <div>
                        <div className="text-2xl font-bold tabular-nums">₹649</div>
                        <div className="text-xs text-[#666]">Netflix · Due 15 Nov</div>
                      </div>
                      {recProgress >= 0.45 && (
                        <div className="inline-block rounded-lg border-[3px] border-[#C93B3B] px-3 py-0.5 text-sm font-black tracking-widest text-[#C93B3B] -rotate-6">
                          PAID
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                        <span className="rounded-full bg-black/10 py-1.5 text-center">Not yet</span>
                        <span className="rounded-full bg-[#111111] py-1.5 text-center font-semibold text-white">
                          {recProgress >= 0.45 ? "Paid ✓" : "Paid"}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-xs text-[#8b8984]">Recurring payments</div>
                    <div className="text-3xl font-bold tabular-nums">₹46,313</div>
                    <div className="text-[11px] text-[#8b8984]">
                      Estimated: ₹1,423 subscriptions, ₹44,890 bills
                    </div>
                    <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[11px]">
                      <span className="rounded-full bg-[#f5f3ee] px-3 py-1 font-medium text-[#111111]">
                        A month
                      </span>
                      <span className="px-3 py-1 text-[#8b8984]">A year</span>
                    </div>
                    <div className="rounded-2xl bg-[#1a1a1d] p-3 border border-white/[0.06]">
                      <div className="text-xs font-medium mb-2">25 Oct to 24 Nov</div>
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[#8b8984]">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                          <span key={i}>{d}</span>
                        ))}
                        {Array.from({ length: 28 }).map((_, i) => {
                          const d = ((i + 25) % 31) + 1;
                          const isNetflix = d === 15;
                          const hasBill = d === 2 || d === 5 || d === 10 || d === 12 || d === 18;
                          return (
                            <div
                              key={i}
                              className={`h-6 rounded-md flex items-center justify-center ${
                                isNetflix
                                  ? "border border-[#f97316] bg-[#f97316]/20 text-white font-bold"
                                  : hasBill
                                  ? "bg-white/10 text-white"
                                  : ""
                              }`}
                            >
                              {d}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span>Coral card bill · Wed</span>
                      <span className="tabular-nums">₹2,394</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 22</span>
                <span className="text-[#f5f3ee]">A bill is due</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                See every bill on its day.
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#9a9892]">
                Add rent, Wi-Fi or Netflix once. When one is due, Panam asks if
                you paid it. Tap Paid and the entry is made.
              </p>

              {/* Scroll-Scrubbed Flipping Tear-Off Calendar (Nov 13 -> 14 -> 15 + PAID Stamp) */}
              <div className="pt-2">
                {recProgress < 0.2 ? (
                  <div className="w-60 rounded-2xl bg-[#F5F3EE] text-[#111111] shadow-2xl overflow-hidden rotate-[-2deg]">
                    <div className="bg-[#C93B3B] px-5 py-2.5 text-center text-white font-medium text-base">
                      November
                    </div>
                    <div className="px-6 pt-4 pb-8 text-center">
                      <div className="text-7xl font-black text-[#1E1E1E] leading-none">13</div>
                      <div className="mt-1 text-base text-[#78756E]">Friday</div>
                    </div>
                  </div>
                ) : recProgress < 0.36 ? (
                  <div className="w-60 rounded-2xl bg-[#F5F3EE] text-[#111111] shadow-2xl overflow-hidden rotate-[-1deg]">
                    <div className="bg-[#C93B3B] px-5 py-2.5 text-center text-white font-medium text-base">
                      November
                    </div>
                    <div className="px-6 pt-4 pb-8 text-center">
                      <div className="text-7xl font-black text-[#1E1E1E] leading-none">14</div>
                      <div className="mt-1 text-base text-[#78756E]">Saturday</div>
                    </div>
                  </div>
                ) : (
                  <div className="relative inline-block">
                    <div className="w-60 rounded-2xl bg-[#F5F3EE] text-[#111111] shadow-2xl overflow-hidden rotate-[-3deg]">
                      <div className="bg-[#C93B3B] px-5 py-2.5 text-center text-white font-medium text-base flex items-center justify-between">
                        <span className="h-2 w-2 rounded-full bg-[#111111]/40" />
                        <span>November</span>
                        <span className="h-2 w-2 rounded-full bg-[#111111]/40" />
                      </div>
                      <div className="px-6 pt-4 pb-6 text-center">
                        <div className="text-7xl font-black tracking-tight text-[#1E1E1E] leading-none">
                          15
                        </div>
                        <div className="mt-1 text-base text-[#78756E]">Sunday</div>
                        <div className="mt-2 font-hand text-xl text-[#1D4ED8] -rotate-3">
                          Netflix, ₹649
                        </div>
                        <div
                          className="mt-1 inline-block rounded-lg border-[3px] border-[#C93B3B] px-4 py-1 text-xl font-black tracking-widest text-[#C93B3B] bg-[#F5F3EE]/90 transition-all duration-300"
                          style={{
                            opacity: recProgress >= 0.45 ? 1 : 0,
                            transform:
                              recProgress >= 0.45
                                ? "scale(1) rotate(-6deg)"
                                : "scale(1.6) rotate(-14deg)",
                          }}
                        >
                          PAID
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 9: SAVINGS GOALS ================= */}
        <section id="goals" className="py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#8b8984]">
                <span className="h-px w-6 bg-white/30" />
                <span>Day 25</span>
                <span className="text-[#f5f3ee]">Saving · A new laptop by February</span>
              </div>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.98]">
                Save for something.
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#9a9892]">
                Pick a target and a date. Panam works out what to set aside each
                salary day. This month, it&apos;s ₹13,278.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight tabular-nums">
                    ₹{goalSaved.toLocaleString("en-IN")}
                  </div>
                  <div className="text-sm text-[#8b8984]">of ₹1,20,000</div>
                </div>

                {/* Interactive progress slider */}
                <div className="space-y-2 max-w-lg">
                  <input
                    type="range"
                    min={20000}
                    max={120000}
                    step={500}
                    value={goalSaved}
                    onChange={(e) => setGoalSaved(Number(e.target.value))}
                    className="w-full accent-[#f5f3ee] cursor-pointer"
                    aria-label="Adjust laptop goal savings"
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        aheadDelta >= 0 ? "text-[#22c55e]" : "text-[#f97316]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      ₹{Math.abs(aheadDelta).toLocaleString("en-IN")}{" "}
                      {aheadDelta >= 0 ? "ahead of plan" : "behind plan"}
                    </span>
                    <span className="text-[#8b8984]">
                      {Math.round((goalSaved / goalTarget) * 100)}% funded
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-8 pt-2">
                  <PiggyBankSticker className="w-24 h-24" />
                  <LaptopSticker />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[295px] rounded-[42px] border-[3.5px] border-[#2d2d2d] bg-[#121212] p-4 shadow-2xl space-y-4">
                <div className="flex items-end gap-1.5 h-20">
                  {[35, 55, 70, 95, 45, 45, 45].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-md ${
                        i === 3 ? "bg-[#f97316]" : i < 3 ? "bg-[#f5f3ee]" : "bg-white/15"
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="rounded-2xl bg-[#1a1a1a] p-3 border border-white/[0.06] flex items-center gap-3">
                  <OrangeCatMascot className="w-10 h-8 shrink-0" />
                  <div className="text-xs text-[#d6d4ce]">
                    ₹{Math.abs(aheadDelta).toLocaleString("en-IN")}{" "}
                    {aheadDelta >= 0 ? "ahead" : "to catch up"} — yours around mid January.
                  </div>
                </div>
                <div className="rounded-2xl bg-[#1a1a1a] p-3 border border-white/[0.06] space-y-2.5">
                  <div className="text-xs text-[#8b8984]">Put aside this salary month</div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold tabular-nums">₹0</span>
                    <span className="text-xs text-[#8b8984]">of ₹13,278</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/app/goals"
                      className="rounded-full bg-[#f5f3ee] py-2 text-center text-xs font-semibold text-[#111111]"
                    >
                      Put aside
                    </Link>
                    <Link
                      href="/app/goals"
                      className="rounded-full bg-white/10 py-2 text-center text-xs font-medium text-[#f5f3ee]"
                    >
                      I bought it
                    </Link>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="text-[#8b8984]">Month by month</div>
                  <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                    <span>Sep</span>
                    <span className="tabular-nums text-[#22c55e]">₹20,000 (+₹5,378)</span>
                  </div>
                  <div className="flex justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                    <span>Aug</span>
                    <span className="tabular-nums">₹20,640</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 10 (SCROLL ILLUMINATED): PRIVACY ================= */}
        <section
          id="privacy"
          ref={privacyRef}
          className="py-24 sm:py-32 border-t border-white/[0.08]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-8 space-y-12">
              <p className="text-sm text-[#9a9892]">
                Private and ad-free, every day of the month.
              </p>
              {[
                {
                  thr: 0.0,
                  title: "No ads.",
                  desc: "Not one, anywhere in the app. No countdown banners, no loan offers.",
                },
                {
                  thr: 0.28,
                  title: "Nothing sold.",
                  desc: "Your entries are never for sale, and zero third-party analytics run inside your ledger.",
                },
                {
                  thr: 0.56,
                  title: "Phone-only, if you like.",
                  desc: "No account needed to start tracking. Sync only when you choose to sign in.",
                },
              ].map((item) => {
                const lit = privProgress >= item.thr;
                return (
                  <div
                    key={item.title}
                    className={`space-y-2 transition-all duration-500 ${
                      lit ? "opacity-100 translate-x-0" : "opacity-25 translate-x-2"
                    }`}
                  >
                    <h3 className="font-serif-display text-5xl sm:text-6xl leading-[0.98] text-[#f5f3ee]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#8b8984]">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div
                className="relative h-44 w-44 rounded-[44px] border border-white/15 bg-[#151517] p-6 shadow-2xl flex items-center justify-center transition-transform duration-500"
                style={{
                  transform: `rotate(${(-6 + privProgress * 12).toFixed(1)}deg) scale(${(0.95 + privProgress * 0.08).toFixed(2)})`,
                }}
              >
                <PanamMark size="xl" className="!h-28 !w-28" />
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 11: FAQ ================= */}
        <section id="faq" className="py-24 sm:py-32 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-serif-display text-5xl sm:text-6xl">
                Questions.
              </h2>
              <p className="mt-3 text-sm text-[#9a9892]">
                Everything about salary cycles, Hinglish voice entry, UPI splits, and privacy.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="text-base font-medium text-[#f5f3ee]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#8b8984] shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-[#9a9892]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CLOSING CTA ================= */}
        <section id="closing" className="py-28 sm:py-36 text-center relative overflow-hidden">
          <div className="hidden md:block absolute left-8 top-12 rounded-2xl bg-[#F5F1E8] px-4 py-2.5 text-[#111111] shadow-2xl -rotate-6 animate-float-slow">
            <div className="text-xs font-bold tabular-nums">₹92,312 credited</div>
            <div className="text-[10px] text-[#7a756c]">Salary</div>
          </div>
          <div className="hidden md:block absolute left-16 bottom-12 scale-75 opacity-90">
            <ChaiSticker />
          </div>
          <div className="hidden md:block absolute left-48 bottom-6 scale-75 opacity-90">
            <TicketSticker />
          </div>
          <div className="hidden md:block absolute right-14 top-12 opacity-95 rotate-6 animate-float-slow">
            <PaidGreenBadge amount="₹1,350" />
          </div>
          <div className="hidden md:block absolute right-12 bottom-10 opacity-90">
            <AutoSticker className="w-28 h-24" />
          </div>
          <div className="hidden md:block absolute right-48 bottom-6 opacity-90">
            <PiggyBankSticker className="w-24 h-24" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="text-xs uppercase tracking-widest text-[#8b8984]">
              Day 31 · Salary comes tomorrow
            </div>
            <h2 className="font-serif-display text-5xl sm:text-7xl leading-[0.96]">
              Calm money starts on salary day.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f3ee] px-6 py-3 text-sm font-semibold text-[#111111] hover:bg-white transition-colors"
              >
                Get it on Google Play
              </Link>
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1b1b1b] px-6 py-3 text-sm font-medium text-[#f5f3ee] hover:bg-[#242424] transition-colors"
              >
                Get started on web <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Circular Scroll Progress & Back-to-Top Ring */}
      {scrollPct > 6 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full bg-[#161618]/90 backdrop-blur-xl shadow-2xl inline-flex items-center justify-center text-[#f5f3ee] hover:scale-105 transition-transform cursor-pointer"
        >
          <svg className="absolute inset-0 h-11 w-11 -rotate-90" viewBox="0 0 44 44">
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.2"
            />
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#f97316"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={119.38}
              strokeDashoffset={119.38 - (119.38 * scrollPct) / 100}
            />
          </svg>
          <ArrowUp className="h-4 w-4 relative z-10" />
        </button>
      )}

      <PreviewAppModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </div>
  );
}
