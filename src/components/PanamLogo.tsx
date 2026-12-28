import React from "react";
import Link from "next/link";

export function PanamMark({
  size = "md",
  inverted = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  inverted?: boolean;
  className?: string;
}) {
  const dim =
    size === "sm"
      ? "h-7 w-7"
      : size === "lg"
      ? "h-10 w-10"
      : size === "xl"
      ? "h-12 w-12"
      : "h-8 w-8";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dim} shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="panamRing" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="50%" stopColor="#F0C446" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="panamGlass" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={inverted ? "#242424" : "#222224"} />
          <stop offset="100%" stopColor={inverted ? "#0E0E0E" : "#111113"} />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="14"
        fill="url(#panamGlass)"
        stroke="url(#panamRing)"
        strokeWidth="2.2"
      />
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="12"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      {/* Geometric P + Rupee fusion mark */}
      <path
        d="M15 14 H28 C32.5 14 35 16.8 35 20.5 C35 24.2 32.5 27 28 27 H19 L29 36"
        stroke="#F5F3EE"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 20.5 H31"
        stroke="#F97316"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M19 14 V35"
        stroke="#F5F3EE"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="34.5" cy="34.5" r="2.6" fill="#F0C446" />
    </svg>
  );
}

export function PanamLogo({
  size = "md",
  showWordmark = true,
  inverted = false,
}: {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  inverted?: boolean;
}) {
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-[18px]";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <PanamMark size={size} inverted={inverted} />
      {showWordmark && (
        <span
          className={`${textSize} font-semibold tracking-tight inline-flex items-baseline ${
            inverted ? "text-[#111111]" : "text-[#f5f3ee]"
          }`}
        >
          panam
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#f97316] transition-transform group-hover:scale-125" />
        </span>
      )}
    </Link>
  );
}
