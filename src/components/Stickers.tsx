import React from "react";

export function ChaiSticker({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-end sticker-cutout ${className}`}>
      <svg viewBox="0 0 110 120" className="w-24 h-28">
        <g stroke="#f5f3ee" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M25 26 L80 26 L70 105 Q52 112 35 105 Z" fill="#C97A3D" />
          <ellipse cx="52.5" cy="26" rx="27.5" ry="7" fill="#E8B27A" />
        </g>
        <path d="M26 27 L79 27 L69 104 Q52 110 36 104 Z" fill="url(#chaiGrad)" />
        <ellipse cx="52.5" cy="27" rx="26.5" ry="6.5" fill="#DF9C63" />
        <ellipse cx="52.5" cy="27" rx="22" ry="4.5" fill="#C67B42" />
        <path d="M35 38 L40 94" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" />
        <defs>
          <linearGradient id="chaiGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D78E4F" />
            <stop offset="100%" stopColor="#9C5723" />
          </linearGradient>
        </defs>
      </svg>
      <div className="-ml-5 mb-2 rotate-[-8deg] rounded-lg border-2 border-[#f5f3ee] bg-[#F5D6D1] px-2.5 py-1 shadow-lg">
        <span className="font-hand text-base font-bold text-[#3f2c27]">₹20</span>
      </div>
    </div>
  );
}

export function BiryaniSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 135" className={`sticker-cutout ${className}`}>
      <g stroke="#f5f3ee" strokeWidth="7" strokeLinejoin="round">
        <ellipse cx="75" cy="72" rx="54" ry="38" fill="#B77B43" />
        <ellipse cx="75" cy="54" rx="52" ry="26" fill="#E88B2B" />
      </g>
      {/* Copper pot */}
      <ellipse cx="75" cy="75" rx="52" ry="36" fill="url(#potGrad)" />
      {/* Handles */}
      <path d="M22 60 C10 56, 10 72, 23 72" fill="none" stroke="#D49A5E" strokeWidth="5" strokeLinecap="round" />
      <path d="M128 60 C140 56, 140 72, 127 72" fill="none" stroke="#D49A5E" strokeWidth="5" strokeLinecap="round" />
      {/* Rice */}
      <ellipse cx="75" cy="54" rx="48" ry="23" fill="#F6B84C" />
      <ellipse cx="75" cy="52" rx="43" ry="18" fill="#FAD275" />
      {/* Spices / Herbs / Chicken */}
      <circle cx="58" cy="48" r="6" fill="#C94A29" />
      <circle cx="88" cy="53" r="7" fill="#B83E22" />
      <circle cx="72" cy="59" r="5" fill="#D45B2A" />
      <path d="M46 53 Q52 46 58 52" stroke="#2F8F46" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M84 44 Q90 38 96 44" stroke="#2F8F46" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Lemon */}
      <path d="M98 40 A11 11 0 0 1 114 48 Z" fill="#FDE047" stroke="#EAB308" strokeWidth="1.5" />
      <defs>
        <linearGradient id="potGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D79A5E" />
          <stop offset="55%" stopColor="#9A6030" />
          <stop offset="100%" stopColor="#5D3617" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AutoSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 140" className={`sticker-cutout ${className}`}>
      <g stroke="#f5f3ee" strokeWidth="7" strokeLinejoin="round">
        <path d="M45 30 Q75 18 106 30 L118 76 L118 112 L34 112 L34 76 Z" fill="#1F8A4C" />
      </g>
      {/* Yellow canopy */}
      <path d="M46 31 Q75 20 105 31 L113 62 L38 62 Z" fill="#FACC15" />
      {/* Windshield */}
      <path d="M43 44 L108 44 L112 67 L39 67 Z" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
      <line x1="75" y1="44" x2="62" y2="66" stroke="#1E293B" strokeWidth="2" />
      {/* Green body */}
      <path d="M35 67 L116 67 L116 108 L35 108 Z" fill="#16A34A" />
      <rect x="44" y="75" width="63" height="24" rx="5" fill="#14532D" />
      {/* Headlight & mudguard */}
      <circle cx="75" cy="84" r="8" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
      <circle cx="48" cy="82" r="4" fill="#F97316" />
      <circle cx="102" cy="82" r="4" fill="#F97316" />
      {/* Wheels */}
      <rect x="33" y="102" width="14" height="20" rx="6" fill="#18181B" />
      <rect x="103" y="102" width="14" height="20" rx="6" fill="#18181B" />
      <rect x="68" y="106" width="14" height="22" rx="6" fill="#18181B" />
    </svg>
  );
}

export function TicketSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`sticker-cutout inline-flex items-center rounded-xl border-[3px] border-[#f5f3ee] bg-[#E89B42] px-4 py-2.5 text-[#3B1E08] shadow-xl -rotate-12 ${className}`}
    >
      <div className="pr-3 border-r-2 border-dashed border-[#3B1E08]/40 text-[10px] font-bold leading-tight uppercase">
        <div>Screen 3</div>
        <div>Row F</div>
        <div className="mt-0.5 text-xs">₹240</div>
      </div>
      <div className="pl-3 text-2xl font-black tracking-tight">F12</div>
    </div>
  );
}

export function BoardingPassSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`sticker-cutout inline-block w-48 rounded-xl border-[3px] border-[#f5f3ee] bg-[#F5F3EE] text-[#111111] overflow-hidden rotate-[-10deg] shadow-2xl ${className}`}
    >
      <div className="bg-[#2F6B7A] px-3 py-1.5 text-white font-black tracking-wider text-sm flex items-center justify-between">
        <span>BOM ✈ GOI</span>
      </div>
      <div className="h-3 bg-[#E06A4B]" />
      <div className="px-3 py-2 flex items-center justify-between">
        <span className="font-hand text-sm text-[#2F6B7A] font-bold">goa trip!</span>
        <span className="text-[10px] font-mono text-[#666]">SEAT 14A</span>
      </div>
    </div>
  );
}

export function CalendarTearSticker({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-60 rounded-2xl bg-[#F5F3EE] text-[#111111] shadow-2xl overflow-hidden rotate-[-3deg] ${className}`}>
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
        <div className="mt-1 inline-block rounded-lg border-[3px] border-[#C93B3B] px-4 py-1 text-xl font-black tracking-widest text-[#C93B3B] -rotate-6 bg-[#F5F3EE]/90">
          PAID
        </div>
      </div>
    </div>
  );
}

export function PiggyBankSticker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 120" className={`sticker-cutout ${className}`}>
      <g stroke="#f5f3ee" strokeWidth="6" strokeLinejoin="round">
        <ellipse cx="64" cy="68" rx="42" ry="33" fill="#F59E0B" />
        <circle cx="64" cy="24" r="11" fill="#FACC15" />
      </g>
      <circle cx="64" cy="24" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
      <text x="64" y="28" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#854D0E">₹</text>
      <ellipse cx="64" cy="68" rx="40" ry="31" fill="url(#piggyGrad)" />
      {/* Ears */}
      <path d="M40 42 L48 28 L57 40 Z" fill="#F59E0B" />
      <path d="M74 40 L83 28 L90 42 Z" fill="#F59E0B" />
      {/* Snout */}
      <ellipse cx="32" cy="72" rx="11" ry="9" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
      <circle cx="29" cy="72" r="1.8" fill="#78350F" />
      <circle cx="35" cy="72" r="1.8" fill="#78350F" />
      {/* Eyes */}
      <circle cx="46" cy="58" r="3.2" fill="#18181B" />
      <circle cx="67" cy="58" r="3.2" fill="#18181B" />
      {/* Smile */}
      <path d="M48 74 Q56 80 64 74" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <rect x="42" y="92" width="10" height="12" rx="4" fill="#D97706" />
      <rect x="76" y="92" width="10" height="12" rx="4" fill="#D97706" />
      {/* Coins */}
      <ellipse cx="96" cy="100" rx="10" ry="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
      <ellipse cx="104" cy="94" rx="10" ry="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
      <defs>
        <linearGradient id="piggyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LaptopSticker({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-block sticker-cutout ${className}`}>
      <svg viewBox="0 0 150 100" className="w-36 h-24">
        <g stroke="#f5f3ee" strokeWidth="6" strokeLinejoin="round">
          <polygon points="24,25 118,16 126,56 32,66" fill="#D4D4D8" />
          <polygon points="32,66 126,56 138,72 44,82" fill="#A1A1AA" />
        </g>
        <polygon points="24,25 118,16 126,56 32,66" fill="#E4E4E7" />
        <polygon points="32,66 126,56 138,72 44,82" fill="#A1A1AA" />
        <polygon points="48,68 118,61 124,69 54,76" fill="#52525B" />
      </svg>
      <div className="-mt-4 ml-12 inline-block rotate-[14deg] rounded-md border-2 border-[#f5f3ee] bg-[#F5F3EE] px-2.5 py-0.5 text-[11px] font-bold text-[#111111] shadow-md">
        ₹1,20,000
      </div>
    </div>
  );
}

export function OrangeCatMascot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 92" className={className}>
      {/* Ears */}
      <path d="M22 44 L18 8 L46 28 Z" fill="#EA580C" />
      <path d="M98 44 L102 8 L74 28 Z" fill="#EA580C" />
      <path d="M25 38 L22 15 L41 28 Z" fill="#FDBA74" />
      <path d="M95 38 L98 15 L79 28 Z" fill="#FDBA74" />
      {/* Head */}
      <ellipse cx="60" cy="54" rx="44" ry="34" fill="#F97316" />
      {/* Stripes */}
      <path d="M60 22 L60 33" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
      <path d="M51 24 L53 33" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M69 24 L67 33" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
      {/* Cheeks */}
      <ellipse cx="60" cy="64" rx="22" ry="15" fill="#FFEDD5" />
      {/* Eyes */}
      <circle cx="42" cy="50" r="5.5" fill="#18181B" />
      <circle cx="78" cy="50" r="5.5" fill="#18181B" />
      <circle cx="40.5" cy="48.5" r="1.8" fill="#FFFFFF" />
      <circle cx="76.5" cy="48.5" r="1.8" fill="#FFFFFF" />
      {/* Nose & smile */}
      <polygon points="56,57 64,57 60,62" fill="#EC4899" />
      <path d="M51 64 Q60 72 69 64" fill="none" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
      {/* Paws */}
      <ellipse cx="34" cy="84" rx="12" ry="7" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.5" />
      <ellipse cx="86" cy="84" rx="12" ry="7" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.5" />
    </svg>
  );
}
