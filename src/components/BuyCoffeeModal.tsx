"use client";

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import {
  Coffee,
  X,
  Copy,
  Check,
  QrCode,
  Smartphone,
  ExternalLink,
  Heart,
} from "lucide-react";
import { buildUpiUri } from "@/lib/format";

const PAYEE_NAME = "Ajith Kumar";
const PAYEE_UPI = "ajithkumarelvin6@okaxis";

const TIERS = [
  { label: "Filter coffee", amount: 99 },
  { label: "Masala chai ×5", amount: 199 },
  { label: "Biryani treat", amount: 499 },
];

export function BuyCoffeeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [selectedAmount, setSelectedAmount] = useState<number>(199);
  const [customInput, setCustomInput] = useState<string>("");
  const [qrTab, setQrTab] = useState<"gpay" | "dynamic">("gpay");
  const [dynamicSvg, setDynamicSvg] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [thanked, setThanked] = useState(false);

  const effectiveAmount = customInput
    ? Math.max(1, Number(customInput) || selectedAmount)
    : selectedAmount;

  const upiQuery = new URLSearchParams({
    pa: PAYEE_UPI,
    pn: PAYEE_NAME,
    am: effectiveAmount.toFixed(2),
    cu: "INR",
    tn: `Buy Panam a coffee (${effectiveAmount} INR)`,
  }).toString();

  const genericUpiUri = buildUpiUri({
    pa: PAYEE_UPI,
    pn: PAYEE_NAME,
    am: effectiveAmount,
    tn: `Buy Panam a coffee`,
  });

  useEffect(() => {
    if (!open || qrTab !== "dynamic") return;
    QRCode.toString(genericUpiUri, {
      type: "svg",
      margin: 2,
      width: 210,
      color: { dark: "#111111", light: "#ffffff" },
    })
      .then(setDynamicSvg)
      .catch(() => setDynamicSvg(""));
  }, [open, qrTab, genericUpiUri]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-white/12 bg-[#161618] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] space-y-5 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F0C446]/15 px-3 py-1 text-xs font-medium text-[#F0C446]">
            <Coffee className="h-3.5 w-3.5" />
            Buy me a coffee
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-[#9a9892] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <h3 className="font-serif-display text-3xl text-[#f5f3ee]">
            Keep Panam calm and ad-free.
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#9a9892]">
            Scan the Google Pay QR or pick a coffee amount to pay directly via
            any UPI app. Zero platform fees—100% goes to the builder.
          </p>
        </div>

        {/* Selectable Tiers + Custom Amount */}
        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {TIERS.map((tier) => {
              const active = !customInput && selectedAmount === tier.amount;
              return (
                <button
                  key={tier.label}
                  type="button"
                  onClick={() => {
                    setCustomInput("");
                    setSelectedAmount(tier.amount);
                    setThanked(false);
                  }}
                  className={`rounded-2xl border p-2.5 text-center transition-all cursor-pointer ${
                    active
                      ? "border-[#F0C446] bg-[#F0C446]/15 shadow-[0_0_20px_rgba(240,196,70,0.12)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  <div className="text-base font-bold text-[#F0C446] tabular-nums">
                    ₹{tier.amount}
                  </div>
                  <div className="mt-0.5 text-[10px] text-[#9a9892]">
                    {tier.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#111113] px-3.5 py-2 text-xs">
            <span className="text-[#8b8984]">Custom ₹</span>
            <input
              type="number"
              min={1}
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                setThanked(false);
              }}
              placeholder="Enter any amount (e.g. 250)"
              className="flex-1 bg-transparent text-sm text-[#f5f3ee] placeholder:text-[#6c6a65] focus:outline-none tabular-nums"
            />
          </div>
        </div>

        {/* QR Switcher: Uploaded GPay QR vs Amount-Locked Dynamic UPI QR */}
        <div className="rounded-2xl border border-white/10 bg-[#111113] p-4 space-y-3">
          <div className="grid grid-cols-2 rounded-full bg-[#1e1e22] p-1 text-xs">
            <button
              type="button"
              onClick={() => setQrTab("gpay")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-colors cursor-pointer ${
                qrTab === "gpay"
                  ? "bg-[#f5f3ee] text-[#111111] font-semibold"
                  : "text-[#9a9892] hover:text-white"
              }`}
            >
              <QrCode className="h-3.5 w-3.5" /> GPay QR
            </button>
            <button
              type="button"
              onClick={() => setQrTab("dynamic")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-colors cursor-pointer ${
                qrTab === "dynamic"
                  ? "bg-[#f5f3ee] text-[#111111] font-semibold"
                  : "text-[#9a9892] hover:text-white"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" /> ₹{effectiveAmount} Quick QR
            </button>
          </div>

          {qrTab === "gpay" ? (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-56 overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
                <img
                  src="/images/gpay-qr.png"
                  alt="Ajith Kumar Google Pay QR Code"
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
              <div className="text-[11px] text-[#8b8984]">
                Scan with Google Pay, PhonePe, Paytm, or any UPI app
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <div className="h-52 w-52 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden shadow-xl">
                {dynamicSvg ? (
                  <div dangerouslySetInnerHTML={{ __html: dynamicSvg }} />
                ) : (
                  <span className="text-xs text-black">Generating QR…</span>
                )}
              </div>
              <div className="text-[11px] text-[#22c55e] font-medium tabular-nums">
                Pre-filled with ₹{effectiveAmount} to {PAYEE_NAME}
              </div>
            </div>
          )}

          {/* Copyable UPI ID */}
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#18181b] px-3 py-2 text-xs">
            <div className="min-w-0">
              <div className="text-[10px] text-[#8b8984]">UPI ID ({PAYEE_NAME})</div>
              <div className="font-mono text-[#f5f3ee] truncate">{PAYEE_UPI}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(PAYEE_UPI);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] text-[#f5f3ee] hover:bg-white/15 shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#22c55e]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct Payable App Buttons */}
        <div className="space-y-2">
          <div className="text-[11px] text-[#8b8984]">
            Pay ₹{effectiveAmount} directly on mobile:
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <a
              href={`tez://upi/pay?${upiQuery}`}
              className="rounded-xl border border-white/10 bg-[#1c1c20] py-2 text-center font-medium text-[#f5f3ee] hover:border-[#4285F4]/60 hover:bg-[#4285F4]/10 transition-colors"
            >
              Google Pay
            </a>
            <a
              href={`phonepe://pay?${upiQuery}`}
              className="rounded-xl border border-white/10 bg-[#1c1c20] py-2 text-center font-medium text-[#f5f3ee] hover:border-[#5f259f]/60 hover:bg-[#5f259f]/15 transition-colors"
            >
              PhonePe
            </a>
            <a
              href={`paytmmp://pay?${upiQuery}`}
              className="rounded-xl border border-white/10 bg-[#1c1c20] py-2 text-center font-medium text-[#f5f3ee] hover:border-[#00BAF2]/60 hover:bg-[#00BAF2]/10 transition-colors"
            >
              Paytm
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={genericUpiUri}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F0C446] py-2.5 text-xs font-semibold text-[#111111] hover:bg-[#f5cf60] transition-colors"
            >
              Pay ₹{effectiveAmount} via UPI <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setThanked(true)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                thanked
                  ? "border-[#22c55e]/50 bg-[#22c55e]/15 text-[#22c55e]"
                  : "border-white/15 bg-white/[0.04] text-[#f5f3ee] hover:bg-white/10"
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              {thanked ? "Thank you! ❤️" : "I've sent it"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
