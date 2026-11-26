import type { Profile } from "./types";

export const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC === "1";

const STORAGE_KEY = "celt-advisor-leads";

export interface BrowserLead {
  sessionId: string;
  savedAt: string;
  status: string;
  locale: string;
  name: string;
  phone: string;
  email: string;
  qualification: string;
  programme: string;
  contactTime: string;
  level: string;
  field: string;
  budget: string;
  timeline: string;
  nationality: string;
  residency: string;
  studyMode: string;
  audience: string;
}

export function leadFromChat(sessionId: string, profile: Profile, status: string, locale: string): BrowserLead {
  return {
    sessionId,
    savedAt: new Date().toISOString(),
    status,
    locale,
    name: profile.name ?? "",
    phone: profile.phone ?? "",
    email: profile.email && profile.email !== "skipped" ? profile.email : "",
    qualification: [profile.level, profile.diplomaStage, profile.working ? "working" : ""].filter(Boolean).join(" · "),
    programme: profile.programmeInterest ?? "",
    contactTime: profile.contactTime ?? "",
    level: profile.level ?? "",
    field: profile.field ?? "",
    budget: profile.budget ?? "",
    timeline: profile.timeline ?? "",
    nationality: profile.nationality ?? "",
    residency: profile.residency ?? "",
    studyMode: profile.studyMode ?? "",
    audience: profile.audience ?? "",
  };
}

export function leadIsWorthKeeping(lead: BrowserLead): boolean {
  return Boolean(lead.name || lead.phone || lead.email || lead.programme);
}

export function saveBrowserLead(lead: BrowserLead) {
  if (typeof window === "undefined") return;
  const current = loadBrowserLeads().filter((item) => item.sessionId !== lead.sessionId);
  current.unshift(lead);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current.slice(0, 40)));
}

export function loadBrowserLeads(): BrowserLead[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function formatLead(lead: BrowserLead): string {
  const lines = [
    "CELT Advisor enquiry",
    lead.name ? `Name: ${lead.name}` : "",
    lead.phone ? `WhatsApp: ${lead.phone}` : "",
    lead.email ? `Email: ${lead.email}` : "",
    lead.qualification ? `Current study: ${lead.qualification}` : "",
    lead.programme ? `Programme: ${lead.programme}` : "",
    lead.contactTime ? `Preferred call time: ${lead.contactTime}` : "",
    [lead.nationality, lead.residency, lead.studyMode, lead.timeline, lead.budget].filter(Boolean).join(" · "),
  ].filter(Boolean);
  return lines.join("\n");
}

export function whatsAppHref(lead: BrowserLead): string {
  return `https://wa.me/96560424582?text=${encodeURIComponent(formatLead(lead))}`;
}

export function emailHref(lead: BrowserLead): string {
  const subject = encodeURIComponent("CELT Advisor enquiry");
  const body = encodeURIComponent(formatLead(lead));
  return `mailto:info@ccc-edu.org?subject=${subject}&body=${body}`;
}
