import React from "react";
import {
  UtensilsCrossed,
  Coffee,
  ShoppingCart,
  Car,
  Home,
  Wifi,
  Tv,
  ShoppingBag,
  Plane,
  TrendingUp,
  HeartPulse,
  Receipt,
  Wallet,
  Sparkles,
  Landmark,
  Banknote,
  CreditCard,
  Umbrella,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UtensilsCrossed,
  Coffee,
  ShoppingCart,
  Car,
  Home,
  Wifi,
  Tv,
  ShoppingBag,
  Plane,
  TrendingUp,
  HeartPulse,
  Receipt,
  Wallet,
  Sparkles,
  Landmark,
  Banknote,
  CreditCard,
  Umbrella,
};

export function CategoryIcon({
  iconName,
  color = "#f97316",
  brand,
  size = "md",
}: {
  iconName: string;
  color?: string;
  brand?: string;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = ICON_MAP[iconName] || Receipt;
  const dim =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : size === "lg"
      ? "h-11 w-11 rounded-2xl"
      : "h-9 w-9 rounded-xl";
  const iconDim = size === "sm" ? "h-3.5 w-3.5" : size === "lg" ? "h-5 w-5" : "h-4 w-4";

  if (brand === "Zomato") {
    return (
      <span
        className={`${dim} inline-flex items-center justify-center bg-[#E23744] text-white font-bold text-[10px] tracking-tight shrink-0 shadow-sm`}
      >
        zomato
      </span>
    );
  }
  if (brand === "Swiggy") {
    return (
      <span
        className={`${dim} inline-flex items-center justify-center bg-[#FC8019] text-white font-bold text-[10px] shrink-0 shadow-sm`}
      >
        swiggy
      </span>
    );
  }
  if (brand === "Netflix") {
    return (
      <span
        className={`${dim} inline-flex items-center justify-center bg-[#141414] border border-white/10 text-[#E50914] font-black text-sm shrink-0`}
      >
        N
      </span>
    );
  }

  return (
    <span
      className={`${dim} inline-flex items-center justify-center shrink-0 border border-white/10`}
      style={{ backgroundColor: `${color}1F`, color }}
    >
      <Icon className={iconDim} />
    </span>
  );
}
