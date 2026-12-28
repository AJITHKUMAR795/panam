import { NextResponse } from "next/server";
import { parseBatchExpenses } from "@/lib/nlp";
import { createSeedState } from "@/lib/seed";
import { getSalaryCycle } from "@/lib/format";

export async function GET() {
  return NextResponse.json({
    name: "panam-mcp",
    version: "1.0.0",
    protocol: "model-context-protocol",
    tools: [
      {
        name: "parse_expenses",
        description: "Parse English or Hinglish expense sentences into structured Panam entries.",
      },
      {
        name: "get_salary_cycle",
        description: "Get the active salary-day cycle dates and remaining days.",
      },
    ],
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      method?: string;
      params?: { name?: string; arguments?: { text?: string; salaryDay?: number } };
    };

    const seed = createSeedState();

    if (body.method === "tools/list") {
      return NextResponse.json({
        tools: [
          { name: "parse_expenses", description: "Parse English/Hinglish expense sentences" },
          { name: "get_salary_cycle", description: "Calculate salary-day budget cycle" },
        ],
      });
    }

    if (body.method === "tools/call") {
      const toolName = body.params?.name;
      if (toolName === "parse_expenses") {
        const text = body.params?.arguments?.text ?? "";
        const parsed = parseBatchExpenses(text, seed.accounts, seed.categories);
        return NextResponse.json({ parsed });
      }
      if (toolName === "get_salary_cycle") {
        const salaryDay = body.params?.arguments?.salaryDay ?? 25;
        return NextResponse.json({ cycle: getSalaryCycle(new Date(), salaryDay) });
      }
    }

    return NextResponse.json({ ok: true, server: "panam-mcp" });
  } catch {
    return NextResponse.json({ error: "Invalid JSON-RPC payload" }, { status: 400 });
  }
}
