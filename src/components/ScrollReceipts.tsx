import React from "react";

export function ElectricityReceipt({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-44 rounded-lg bg-[#E9ECEB] p-3.5 text-[#222] shadow-2xl border border-white/80 rotate-[-7deg] ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] text-[#666] border-b border-dashed border-[#bbb] pb-1.5">
        <span className="font-bold">⚡ POWER BILL</span>
        <span>OCT</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-sm font-bold">₹1,842</span>
        <span className="rounded border-2 border-[#C93B3B] px-1.5 py-0.5 text-[10px] font-black tracking-wider text-[#C93B3B] -rotate-12">
          PAID
        </span>
      </div>
    </div>
  );
}

export function TrainTicketSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-56 rounded-xl border-2 border-[#f5f3ee] bg-[#F4D3C8] p-3 text-[#2B1A16] shadow-2xl rotate-[-4deg] ${className}`}
    >
      <div className="flex items-center justify-between text-xs font-black tracking-wide border-b border-dashed border-[#2B1A16]/30 pb-1.5">
        <span>MUMBAI → PUNE</span>
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-mono">
        <span>COACH C2</span>
        <span>SEAT 34</span>
        <span>₹445</span>
      </div>
    </div>
  );
}

export function RentReceiptSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-52 rounded-lg bg-[#F4EDD3] p-3.5 text-[#2A261B] shadow-2xl border border-white/70 rotate-[3deg] ${className}`}
    >
      <div className="text-[10px] font-bold tracking-widest text-[#6E6753] border-b border-[#D9CFAA] pb-1">
        RENT RECEIPT
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <span className="font-hand text-xl font-bold text-[#1D4ED8]">₹18,000</span>
        <span className="rounded-md border-2 border-[#C93B3B] px-2 py-0.5 text-xs font-black text-[#C93B3B] -rotate-6">
          PAID
        </span>
      </div>
    </div>
  );
}

export function BiryaniReceiptSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-44 rounded-lg bg-[#F3F2EE] p-3.5 text-[#181818] shadow-2xl border border-white rotate-[-5deg] ${className}`}
    >
      <div className="border-b border-dashed border-[#bbb] pb-2 text-center">
        <span className="inline-block rounded bg-[#F59E0B] px-2 py-0.5 text-[11px] font-black tracking-wide text-[#111]">
          BIRYANI ₹486
        </span>
      </div>
      <div className="mt-2 space-y-1 font-mono text-[9px] text-[#666]">
        <div className="flex justify-between">
          <span>DUM BIRYANI</span>
          <span>420</span>
        </div>
        <div className="flex justify-between">
          <span>DELIVERY + TAX</span>
          <span>66</span>
        </div>
      </div>
      <div className="mt-2.5 h-4 w-full bg-[repeating-linear-gradient(90deg,#111_0,#111_2px,transparent_2px,transparent_4px)] opacity-80" />
    </div>
  );
}

export function GroceryNotepadSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-48 rounded-lg bg-[#ECEFF4] p-3.5 text-[#1E293B] shadow-2xl border border-white rotate-[2deg] ${className}`}
    >
      <div className="space-y-1 font-hand text-xs text-[#1D4ED8]">
        <div>✓ Atta 5kg · 260</div>
        <div>✓ Dal 1kg · 140</div>
        <div>✓ Milk 2L · 66</div>
        <div>✓ Eggs 12 · 84</div>
      </div>
      <div className="mt-2 flex justify-end">
        <span className="rounded bg-[#FDE047] px-2 py-0.5 font-mono text-[11px] font-bold text-[#111]">
          ₹550
        </span>
      </div>
    </div>
  );
}

export function PaidGreenBadge({
  amount = "₹1,350",
  className = "",
}: {
  amount?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-2xl border-[3px] border-[#f5f3ee] bg-[#F5F3EE] px-4 py-2.5 shadow-2xl ${className}`}
    >
      <span className="h-6 w-6 rounded-full bg-[#22c55e] text-white inline-flex items-center justify-center text-xs font-bold">
        ✓
      </span>
      <span className="text-sm font-bold text-[#111111] tabular-nums">
        Paid {amount}
      </span>
    </div>
  );
}
