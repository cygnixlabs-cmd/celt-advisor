import { readFileSync } from "fs";
import path from "path";
import type { CounselResult } from "./types";
import { safeReply } from "./guardrails";

let cached: { knowledge: string; playbook: string } | null = null;

function docs() {
  if (cached) return cached;
  const knowledge = readFileSync(path.join(process.cwd(), "knowledge", "CELT_KNOWLEDGE.md"), "utf8");
  const playbook = readFileSync(path.join(process.cwd(), "docs", "COUNSELLOR_PLAYBOOK.md"), "utf8");
  cached = { knowledge, playbook };
  return cached;
}

export function llmConfigured(): boolean {
  return Boolean(process.env.LLM_API_KEY || process.env.OPENAI_API_KEY);
}

export async function phraseReply(
  guided: CounselResult,
  messages: { role: "user" | "assistant"; content: string }[],
): Promise<{ reply: string; engine: "llm" | "guided" }> {
  const key = process.env.LLM_API_KEY || process.env.OPENAI_API_KEY;
  if (!key) return { reply: guided.reply, engine: "guided" };
  const base = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.LLM_MODEL || "gpt-4o-mini";
  const { knowledge, playbook } = docs();
  const recognition = guided.stage === "recognition";
  const system = [
    "You phrase the next message for CELT Advisor, a phone chat for CELT Educational Consultancy Centre in Hawally, Kuwait.",
    "Rewrite the brief in the student's language. Keep every fact. Do not add fees, universities, intakes, recognition claims, or promises.",
    "2 to 5 short sentences. Warm, plain, specific. One question if the brief asks one.",
    "Never say a CELT qualification is or is not recognised in Kuwait. If the brief refuses that question, keep the refusal.",
    "Never guarantee a visa, admission, scholarship, exemption, or exam score.",
    "",
    knowledge,
    "",
    playbook,
  ].join("\n");
  const brief = [
    `Locale: ${guided.locale}. Stage: ${guided.stage}.`,
    "Say this content, in your own words, without new facts:",
    guided.reply,
    "",
    "Recent conversation:",
    ...messages.slice(-8).map((m) => `${m.role}: ${m.content}`),
  ].join("\n");
  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 400,
        messages: [
          { role: "system", content: system },
          { role: "user", content: brief },
        ],
      }),
    });
    if (!response.ok) return { reply: guided.reply, engine: "guided" };
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim() ?? "";
    return { reply: safeReply(text, guided.reply, recognition), engine: text ? "llm" : "guided" };
  } catch {
    return { reply: guided.reply, engine: "guided" };
  }
}
