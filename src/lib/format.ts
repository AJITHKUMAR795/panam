import type { Entry, Group, GroupMember } from "./types";

export function formatINR(
  value: number,
  options?: { showSign?: boolean; compact?: boolean; decimals?: number }
): string {
  const abs = Math.abs(value);
  const decimals = options?.decimals ?? (Number.isInteger(abs) ? 0 : 2);
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  const sign =
    value < 0 ? "−" : options?.showSign && value > 0 ? "+" : "";
  return `${sign}₹${formatted}`;
}

export function clampDayInMonth(year: number, monthZeroIndexed: number, day: number): number {
  const lastDay = new Date(year, monthZeroIndexed + 1, 0).getDate();
  return Math.min(Math.max(1, day), lastDay);
}

export interface SalaryCycle {
  start: Date;
  end: Date;
  startIso: string;
  endIso: string;
  key: string;
  label: string;
  shortLabel: string;
  totalDays: number;
  elapsedDays: number;
  daysLeft: number;
}

export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatShortDate(iso: string): string {
  const d = parseIsoDate(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function getSalaryCycle(
  referenceDate: Date,
  salaryDay: number,
  cycleOffset = 0
): SalaryCycle {
  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  // Determine current cycle start month
  let startYear = ref.getFullYear();
  let startMonth = ref.getMonth();
  const clampedTodaySalaryDay = clampDayInMonth(startYear, startMonth, salaryDay);

  if (ref.getDate() < clampedTodaySalaryDay) {
    startMonth -= 1;
    if (startMonth < 0) {
      startMonth = 11;
      startYear -= 1;
    }
  }

  // Apply offset (e.g., -1 for previous salary cycle)
  const shifted = new Date(startYear, startMonth + cycleOffset, 1);
  const sYear = shifted.getFullYear();
  const sMonth = shifted.getMonth();
  const sDay = clampDayInMonth(sYear, sMonth, salaryDay);
  const start = new Date(sYear, sMonth, sDay);

  const nextBase = new Date(sYear, sMonth + 1, 1);
  const nYear = nextBase.getFullYear();
  const nMonth = nextBase.getMonth();
  const nDay = clampDayInMonth(nYear, nMonth, salaryDay);
  const nextStart = new Date(nYear, nMonth, nDay);
  const end = new Date(nextStart.getTime() - 24 * 60 * 60 * 1000);

  const msPerDay = 24 * 60 * 60 * 1000;
  const totalDays = Math.round((end.getTime() - start.getTime()) / msPerDay) + 1;

  let elapsedDays = Math.round((ref.getTime() - start.getTime()) / msPerDay) + 1;
  elapsedDays = Math.max(1, Math.min(totalDays, elapsedDays));
  const daysLeft = Math.max(0, totalDays - elapsedDays);

  const startStr = start.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const endStr = end.toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  return {
    start,
    end,
    startIso: toIsoDate(start),
    endIso: toIsoDate(end),
    key: toIsoDate(start),
    label: `${startStr} – ${endStr}`,
    shortLabel: start.toLocaleDateString("en-IN", { month: "long" }),
    totalDays,
    elapsedDays,
    daysLeft,
  };
}

export function getEntryPersonalAmount(entry: Entry): number {
  return entry.myShare !== undefined ? entry.myShare : entry.amount;
}

export interface MemberBalance {
  member: GroupMember;
  net: number; // positive => group owes them; negative => they owe group
}

export interface SimplifiedDebt {
  from: GroupMember;
  to: GroupMember;
  amount: number;
}

export function computeGroupBalances(group: Group): {
  memberBalances: MemberBalance[];
  myNet: number;
  simplifiedDebts: SimplifiedDebt[];
  totalSpent: number;
} {
  const map: Record<string, number> = {};
  for (const m of group.members) {
    map[m.id] = 0;
  }

  let totalSpent = 0;
  for (const exp of group.expenses) {
    totalSpent += exp.amount;
    if (map[exp.paidById] !== undefined) {
      map[exp.paidById] += exp.amount;
    }
    for (const [mid, share] of Object.entries(exp.splits)) {
      if (map[mid] !== undefined) {
        map[mid] -= share;
      }
    }
  }

  for (const s of group.settlements) {
    if (map[s.fromId] !== undefined) map[s.fromId] += s.amount;
    if (map[s.toId] !== undefined) map[s.toId] -= s.amount;
  }

  const memberBalances = group.members.map((member) => ({
    member,
    net: Math.round(map[member.id] ?? 0),
  }));

  const me = group.members.find((m) => m.isMe) ?? group.members[0];
  const myNet = me ? Math.round(map[me.id] ?? 0) : 0;

  // Greedy debt simplification
  const creditors = memberBalances
    .filter((b) => b.net > 1)
    .map((b) => ({ ...b }))
    .sort((a, b) => b.net - a.net);
  const debtors = memberBalances
    .filter((b) => b.net < -1)
    .map((b) => ({ ...b, net: Math.abs(b.net) }))
    .sort((a, b) => b.net - a.net);

  const simplifiedDebts: SimplifiedDebt[] = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].net, creditors[j].net);
    if (pay > 0) {
      simplifiedDebts.push({
        from: debtors[i].member,
        to: creditors[j].member,
        amount: Math.round(pay),
      });
    }
    debtors[i].net -= pay;
    creditors[j].net -= pay;
    if (debtors[i].net <= 1) i++;
    if (creditors[j].net <= 1) j++;
  }

  return { memberBalances, myNet, simplifiedDebts, totalSpent };
}

export function buildUpiUri(params: {
  pa: string;
  pn: string;
  am: number;
  tn: string;
}): string {
  const q = new URLSearchParams({
    pa: params.pa,
    pn: params.pn,
    am: params.am.toFixed(2),
    cu: "INR",
    tn: params.tn,
  });
  return `upi://pay?${q.toString()}`;
}
