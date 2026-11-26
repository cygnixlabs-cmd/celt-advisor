import { counsel } from "@/lib/counsellor";
import { leadFromProfile, upsertLead } from "@/lib/leads";
import { phraseReply } from "@/lib/llm";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface Body {
  sessionId?: string;
  locale?: "en" | "ar";
  messages?: { role: "user" | "assistant"; content: string }[];
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON conversation." }, { status: 400 });
  }
  const messages = (body.messages ?? [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-30)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!messages.some((m) => m.role === "user")) {
    return NextResponse.json({ error: "Write a message first." }, { status: 400 });
  }
  const guided = counsel(messages, body.locale);
  const phrased = await phraseReply(guided, messages);
  const sessionId = (body.sessionId || "").slice(0, 80) || "anonymous";
  const profile = guided.profile;
  let saved = false;
  if (profile.name || profile.phone || profile.email) {
    await upsertLead(
      leadFromProfile(profile, {
        sessionId,
        locale: guided.locale,
        status: guided.stage === "closed" ? "confirmed" : "partial",
        transcript: messages,
      }),
    );
    saved = true;
  }
  return NextResponse.json({
    reply: phrased.reply,
    chips: guided.chips,
    stage: guided.stage,
    locale: guided.locale,
    engine: phrased.engine,
    saved,
    profile: {
      name: profile.name ?? "",
      programme: profile.programmeInterest ?? "",
    },
  });
}
