import { randomBytes } from "crypto";
import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import type { Profile } from "./types";

export interface Lead {
  id: string;
  sessionId: string;
  createdAt: string;
  updatedAt: string;
  status: "partial" | "confirmed";
  locale: string;
  name: string;
  phone: string;
  email: string;
  qualification: string;
  programme: string;
  contactTime: string;
  level: string;
  field: string;
  goal: string;
  budget: string;
  timeline: string;
  nationality: string;
  residency: string;
  studyMode: string;
  working: string;
  audience: string;
  destination: string;
  concerns: string;
  transcript: { role: string; content: string }[];
}

const filePath = () => path.join(process.cwd(), "data", "leads.json");

async function readAll(): Promise<Lead[]> {
  try {
    const raw = await readFile(filePath(), "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(leads: Lead[]) {
  await mkdir(path.dirname(filePath()), { recursive: true });
  const target = filePath();
  const tmp = `${target}.tmp`;
  await writeFile(tmp, JSON.stringify(leads, null, 2));
  await rename(tmp, target);
}

export function leadFromProfile(
  profile: Profile,
  extras: {
    sessionId: string;
    locale: string;
    status: "partial" | "confirmed";
    transcript: { role: string; content: string }[];
  },
): Omit<Lead, "id" | "createdAt" | "updatedAt"> {
  return {
    sessionId: extras.sessionId,
    status: extras.status,
    locale: extras.locale,
    name: profile.name ?? "",
    phone: profile.phone ?? "",
    email: profile.email && profile.email !== "skipped" ? profile.email : "",
    qualification: [profile.level, profile.diplomaStage, profile.working ? "working" : ""]
      .filter(Boolean)
      .join(" · "),
    programme: profile.programmeInterest ?? "",
    contactTime: profile.contactTime ?? "",
    level: profile.level ?? "",
    field: profile.field ?? "",
    goal: profile.goal ?? "",
    budget: profile.budget ?? "",
    timeline: profile.timeline ?? "",
    nationality: profile.nationality ?? "",
    residency: profile.residency ?? "",
    studyMode: profile.studyMode ?? "",
    working: profile.working ? "yes" : "",
    audience: profile.audience ?? "self",
    destination: profile.destination ?? "",
    concerns: profile.concerns.join("; "),
    transcript: extras.transcript.slice(-24),
  };
}

export async function upsertLead(input: Omit<Lead, "id" | "createdAt" | "updatedAt">): Promise<Lead> {
  const leads = await readAll();
  const now = new Date().toISOString();
  const index = leads.findIndex((lead) => lead.sessionId === input.sessionId);
  if (index >= 0) {
    const prev = leads[index];
    const next: Lead = {
      ...prev,
      ...input,
      id: prev.id,
      createdAt: prev.createdAt,
      updatedAt: now,
      status: input.status === "confirmed" || prev.status === "confirmed" ? "confirmed" : "partial",
    };
    leads[index] = next;
    await writeAll(leads);
    return next;
  }
  const created: Lead = {
    ...input,
    id: `l_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
    createdAt: now,
    updatedAt: now,
  };
  leads.unshift(created);
  await writeAll(leads);
  return created;
}

export async function listLeads(): Promise<Lead[]> {
  const leads = await readAll();
  return leads.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

const CSV_COLUMNS: (keyof Lead)[] = [
  "id",
  "createdAt",
  "updatedAt",
  "status",
  "locale",
  "name",
  "phone",
  "email",
  "qualification",
  "programme",
  "contactTime",
  "level",
  "field",
  "goal",
  "budget",
  "timeline",
  "nationality",
  "residency",
  "studyMode",
  "working",
  "audience",
  "destination",
  "concerns",
  "sessionId",
];

function csvCell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function leadsToCsv(leads: Lead[]): string {
  const header = CSV_COLUMNS.join(",");
  const rows = leads.map((lead) => CSV_COLUMNS.map((key) => csvCell(String(lead[key] ?? ""))).join(","));
  return [header, ...rows].join("\n");
}
