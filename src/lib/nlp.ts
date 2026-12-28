import type { Account, Category } from "./types";
import { toIsoDate } from "./format";

export interface ParsedEntryDraft {
  id: string;
  title: string;
  amount: number;
  categoryId: string;
  merchant?: string;
  accountId: string;
  date: string;
  selected: boolean;
  confidence: "high" | "medium";
}

const HINGLISH_NUMBERS: Record<string, number> = {
  ek: 1,
  do: 2,
  teen: 3,
  char: 4,
  chaar: 4,
  paanch: 5,
  panch: 5,
  chhe: 6,
  saat: 7,
  aath: 8,
  nau: 9,
  das: 10,
  gyarah: 11,
  barah: 12,
  pandrah: 15,
  bees: 20,
  pachees: 25,
  pachis: 25,
  tees: 30,
  chalis: 40,
  chaalis: 40,
  pachaas: 50,
  pachas: 50,
  saath: 60,
  sattar: 70,
  assi: 80,
  nabbe: 90,
  sau: 100,
  so: 100,
  dedh: 150,
  dhai: 250,
  hazaar: 1000,
  hazar: 1000,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  hundred: 100,
  thousand: 1000,
};

const KEYWORD_CATEGORY_MAP: Array<{
  keywords: string[];
  categoryId: string;
  merchant?: string;
}> = [
  { keywords: ["zomato", "biryani"], categoryId: "food-delivery", merchant: "Zomato" },
  { keywords: ["swiggy", "instamart"], categoryId: "food-delivery", merchant: "Swiggy" },
  {
    keywords: ["chai", "tea", "coffee", "cafe", "samosa", "lunch", "dinner", "breakfast", "snacks", "khana", "dosa", "roti", "thali", "food"],
    categoryId: "food",
  },
  { keywords: ["auto", "rickshaw", "ola", "uber", "rapido", "metro", "bus", "train", "cab", "taxi", "petrol", "fuel"], categoryId: "transport" },
  { keywords: ["kirana", "grocery", "groceries", "milk", "doodh", "sabzi", "blinkit", "zepto", "bigbasket", "vegetables"], categoryId: "groceries" },
  { keywords: ["rent", "kiraya", "maintenance"], categoryId: "rent" },
  { keywords: ["wifi", "broadband", "jio", "airtel", "electricity", "bijli", "water", "gas", "bill", "recharge"], categoryId: "bills" },
  { keywords: ["netflix", "spotify", "prime", "hotstar", "youtube", "movie", "cinema", "pvr", "inox"], categoryId: "entertainment" },
  { keywords: ["amazon", "flipkart", "myntra", "shopping", "clothes", "shoes"], categoryId: "shopping" },
  { keywords: ["sip", "mutual fund", "index", "nifty"], categoryId: "investment" },
  { keywords: ["pharmacy", "medicine", "doctor", "medical", "dawai"], categoryId: "health" },
];

function extractAmount(segment: string): { amount: number | null; cleaned: string } {
  const lower = segment.toLowerCase();

  // Check compound Hinglish like "do sau", "paanch sau", "dedh sau", "do hazaar"
  const compoundMatch = lower.match(
    /\b(ek|do|teen|char|chaar|paanch|panch|dedh|dhai)\s+(sau|so|hazaar|hazar)\b/
  );
  if (compoundMatch) {
    const base = HINGLISH_NUMBERS[compoundMatch[1]] ?? 1;
    const mult = compoundMatch[2].startsWith("h") ? 1000 : 100;
    const val = base < 10 ? base * mult : base;
    const cleaned = segment.replace(new RegExp(compoundMatch[0], "i"), "").trim();
    return { amount: val, cleaned };
  }

  // Numeric pattern e.g. ₹840, 1,200, 1.5k, 486
  const numMatch = segment.match(/(?:₹|rs\.?\s*)?(\d[\d,]*(?:\.\d+)?)\s*(k)?\b/i);
  if (numMatch) {
    const raw = parseFloat(numMatch[1].replace(/,/g, ""));
    const val = numMatch[2] ? raw * 1000 : raw;
    if (!Number.isNaN(val) && val > 0) {
      const cleaned = segment.replace(numMatch[0], "").trim();
      return { amount: Math.round(val), cleaned };
    }
  }

  // Single Hinglish number word
  for (const [word, val] of Object.entries(HINGLISH_NUMBERS)) {
    const regex = new RegExp(`\\b${word}\\b`, "i");
    if (regex.test(lower)) {
      const cleaned = segment.replace(regex, "").trim();
      return { amount: val, cleaned };
    }
  }

  return { amount: null, cleaned: segment };
}

function detectDate(segment: string, baseDate: Date): { date: string; cleaned: string } {
  const lower = segment.toLowerCase();
  const d = new Date(baseDate);
  if (/\b(kal|yesterday)\b/.test(lower)) {
    d.setDate(d.getDate() - 1);
    return { date: toIsoDate(d), cleaned: segment.replace(/\b(kal|yesterday)\b/gi, "").trim() };
  }
  if (/\b(parso)\b/.test(lower)) {
    d.setDate(d.getDate() - 2);
    return { date: toIsoDate(d), cleaned: segment.replace(/\b(parso)\b/gi, "").trim() };
  }
  if (/\b(aaj|today)\b/.test(lower)) {
    return { date: toIsoDate(d), cleaned: segment.replace(/\b(aaj|today)\b/gi, "").trim() };
  }
  return { date: toIsoDate(d), cleaned: segment };
}

function detectAccount(
  segment: string,
  accounts: Account[],
  fallbackAccountId: string
): { accountId: string; cleaned: string; matched: boolean } {
  const lower = segment.toLowerCase();
  for (const acc of accounts) {
    const accLower = acc.name.toLowerCase();
    const prepRegex = new RegExp(`\\b(?:from|via|on|by|se)\\s+${accLower}\\b`, "i");
    if (prepRegex.test(lower)) {
      return {
        accountId: acc.id,
        cleaned: segment.replace(prepRegex, "").trim(),
        matched: true,
      };
    }
    const bareRegex = new RegExp(`\\b${accLower}\\b`, "i");
    if (bareRegex.test(lower) && (acc.type === "cash" || acc.type === "card")) {
      return {
        accountId: acc.id,
        cleaned: segment.replace(bareRegex, "").trim(),
        matched: true,
      };
    }
  }
  return { accountId: fallbackAccountId, cleaned: segment, matched: false };
}

function detectCategory(
  text: string,
  categories: Category[]
): { categoryId: string; merchant?: string } {
  const lower = text.toLowerCase();
  for (const rule of KEYWORD_CATEGORY_MAP) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      const exists = categories.some((c) => c.id === rule.categoryId);
      if (exists) {
        return { categoryId: rule.categoryId, merchant: rule.merchant };
      }
    }
  }
  return { categoryId: "other" };
}

export function parseBatchExpenses(
  input: string,
  accounts: Account[],
  categories: Category[],
  referenceDate = new Date()
): ParsedEntryDraft[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const defaultAccount = accounts[0]?.id ?? "everyday";
  const segments = trimmed
    .split(/[,;\n]+|\s+(?:and|aur|&)\s+/i)
    .map((s) => s.trim())
    .filter(Boolean);

  // Check if a trailing account applies to all segments (e.g., "chai 20, auto 120 from cash")
  let globalAccountId = defaultAccount;
  if (segments.length > 1) {
    const lastCheck = detectAccount(segments[segments.length - 1], accounts, defaultAccount);
    if (lastCheck.matched) {
      globalAccountId = lastCheck.accountId;
    }
  }

  const results: ParsedEntryDraft[] = [];

  segments.forEach((rawSegment, idx) => {
    let seg = rawSegment
      .replace(/\b(rupaye|rupees|rs\.?|inr|ka|ke|ki|for|spent|paid)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    const dateRes = detectDate(seg, referenceDate);
    seg = dateRes.cleaned;

    const accRes = detectAccount(seg, accounts, globalAccountId);
    seg = accRes.cleaned;

    const amtRes = extractAmount(seg);
    seg = amtRes.cleaned.replace(/^[-–:]+|[-–:]+$/g, "").trim();

    if (!amtRes.amount || amtRes.amount <= 0) return;

    const title = seg
      ? seg.charAt(0).toUpperCase() + seg.slice(1)
      : "Quick expense";
    const { categoryId, merchant } = detectCategory(title, categories);

    results.push({
      id: `draft-${Date.now()}-${idx}`,
      title,
      amount: amtRes.amount,
      categoryId,
      merchant,
      accountId: accRes.accountId,
      date: dateRes.date,
      selected: true,
      confidence: title !== "Quick expense" ? "high" : "medium",
    });
  });

  return results;
}
