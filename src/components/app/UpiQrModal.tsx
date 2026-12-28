"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { X, Copy, Check, MessageCircle, ExternalLink } from "lucide-react";
import { buildUpiUri, formatINR } from "@/lib/format";

export function UpiQrModal({
  open,
  onClose,
  payeeName,
  payeeUpi,
  amount,
  groupName,
  onRecordPaid,
}: {
  open: boolean;
  onClose: () => void;
  payeeName: string;
  payeeUpi: string;
  amount: number;
  groupName: string;
  onRecordPaid: () => void;
}) {
  const [svgMarkup, setSvgMarkup] = useState("");
  const [copied, setCopied] = useState(false);

  const upiUri = buildUpiUri({
    pa: payeeUpi || "friend@okicici",
    pn: payeeName,
    am: amount,
    tn: `Panam settle: ${groupName}`,
  });

  useEffect(() => {
    if (!open) return;
    QRCode.toString(upiUri, {
      type: "svg",
      margin: 2,
      width: 200,
      color: { dark: "#111111", light: "#ffffff" },
    })
      .then(setSvgMarkup)
      .catch(() => setSvgMarkup(""));
  }, [open, upiUri]);

  if (!open) return null;

  const whatsappText = encodeURIComponent(
    `Hey ${payeeName}, settling ${formatINR(amount)} for ${groupName} via Panam UPI: ${upiUri}`
  );

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#171717] p-6 shadow-2xl space-y-5 text-center"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#9a9892]">Settle via UPI</span>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/10 inline-flex items-center justify-center text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <div className="text-xs text-[#8b8984]">Pay {payeeName}</div>
          <div className="text-3xl font-bold tabular-nums mt-0.5">{formatINR(amount)}</div>
          <div className="text-xs text-[#9a9892] font-mono mt-1">{payeeUpi}</div>
        </div>

        <div className="mx-auto w-52 h-52 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden">
          {svgMarkup ? (
            <div dangerouslySetInnerHTML={{ __html: svgMarkup }} />
          ) : (
            <span className="text-xs text-black">Generating QR…</span>
          )}
        </div>

        <div className="space-y-2">
          <a
            href={upiUri}
            className="w-full rounded-full bg-[#f5f3ee] py-2.5 text-xs font-semibold text-[#111111] inline-flex items-center justify-center gap-1.5 hover:bg-white"
          >
            Open UPI App <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(upiUri);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="rounded-full border border-white/15 py-2 text-xs text-[#d6d4ce] inline-flex items-center justify-center gap-1.5 hover:bg-white/10 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#22c55e]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy link"}
            </button>
            <a
              href={`https://wa.me/?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 py-2 text-xs text-[#22c55e] inline-flex items-center justify-center gap-1.5 hover:bg-[#22c55e]/10"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onRecordPaid();
              onClose();
            }}
            className="w-full rounded-full bg-[#22c55e] py-2.5 text-xs font-semibold text-[#111111] hover:bg-emerald-400 cursor-pointer"
          >
            ✓ I paid — Record settlement
          </button>
        </div>
      </div>
    </div>
  );
}
