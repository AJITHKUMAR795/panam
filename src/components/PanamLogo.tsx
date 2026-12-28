import React from "react";
import Link from "next/link";

export function PanamLogo({
  size = "md",
  showWordmark = true,
  inverted = false,
}: {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  inverted?: boolean;
}) {
  const boxSize =
    size === "sm"
      ? "h-6 w-6 rounded-md text-xs"
      : size === "lg"
      ? "h-9 w-9 rounded-xl text-base"
      : "h-7 w-7 rounded-lg text-sm";

  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-[17px]";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <span
        className={`${boxSize} inline-flex items-center justify-center font-bold transition-transform group-hover:scale-105 ${
          inverted
            ? "bg-[#111111] text-[#f5f3ee]"
            : "bg-[#f5f3ee] text-[#111111]"
        }`}
      >
        ₹
      </span>
      {showWordmark && (
        <span
          className={`${textSize} font-semibold tracking-tight ${
            inverted ? "text-[#111111]" : "text-[#f5f3ee]"
          }`}
        >
          panam
        </span>
      )}
    </Link>
  );
}
