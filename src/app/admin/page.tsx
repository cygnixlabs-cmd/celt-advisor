"use client";

import { useEffect, useState } from "react";

interface Lead {
  id: string;
  updatedAt: string;
  status: string;
  name: string;
  phone: string;
  email: string;
  qualification: string;
  programme: string;
  contactTime: string;
  nationality: string;
  residency: string;
  studyMode: string;
  timeline: string;
  budget: string;
  locale: string;
}

function StaticAdmin() {
  return (
    <main className="min-h-[100dvh] bg-paper px-5 py-10 text-navy">
      <h1 className="text-3xl font-semibold">Counsellor desk</h1>
      <p className="mt-4 max-w-xl leading-7">
        This public copy keeps each enquiry in the visitor’s browser and asks them to send it on WhatsApp or email.
        The password-protected lead list and CSV export are part of the server deployment.
      </p>
      <a className="mt-6 inline-block font-semibold text-teal" href="../">
        Back to the advisor
      </a>
    </main>
  );
}

export default function AdminPage() {
  if (process.env.NEXT_PUBLIC_STATIC === "1") return <StaticAdmin />;
  return <ServerAdmin />;
}

function ServerAdmin() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [query, setQuery] = useState("");

  async function load() {
    const response = await fetch("/api/admin/leads");
    if (response.status === 401) {
      setAuthed(false);
      setLeads(null);
      return;
    }
    const data = await response.json();
    setAuthed(true);
    setLeads(data.leads ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Could not sign in.");
      return;
    }
    setPassword("");
    await load();
  }

  const shown = (leads ?? []).filter((lead) => {
    const hay = Object.values(lead).join(" ").toLowerCase();
    return hay.includes(query.toLowerCase());
  });

  return (
    <main className="min-h-[100dvh] bg-paper text-navy">
      <header className="bg-navy px-5 py-4 text-white">
        <p className="text-xs uppercase tracking-[0.16em] text-yellow">CELT Advisor</p>
        <h1 className="text-2xl font-semibold">Leads</h1>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">
        {!authed && (
          <form onSubmit={login} className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Counsellor sign-in</h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">
              This page is for CELT staff. The password is the ADMIN_PASSWORD environment variable.
            </p>
            <label className="mt-4 block text-sm font-semibold" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-mist px-3 py-3"
              autoComplete="current-password"
            />
            {error && <p className="mt-3 text-sm text-orange">{error}</p>}
            <button className="mt-4 rounded-full bg-orange px-5 py-2.5 font-semibold text-white" type="submit">
              Open leads
            </button>
          </form>
        )}

        {authed && leads && (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm">{shown.length} lead{shown.length === 1 ? "" : "s"}</p>
              <div className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, phone, programme"
                  className="rounded-full border border-mist bg-white px-4 py-2 text-sm"
                />
                <a className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white" href="/api/admin/leads?format=csv">
                  Export CSV
                </a>
              </div>
            </div>
            {shown.length === 0 ? (
              <div className="mt-6 rounded-3xl bg-white p-8 text-center">
                <p className="text-lg font-semibold">No leads yet</p>
                <p className="mt-2 text-sm text-ink/70">When a student shares a name, phone, or email, it appears here.</p>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto rounded-3xl bg-white shadow-sm">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead className="bg-mist/70 text-xs uppercase tracking-wide text-navy/70">
                    <tr>
                      {["When", "Status", "Name", "WhatsApp", "Email", "Qualification", "Programme", "Call", "Notes"].map((h) => (
                        <th key={h} className="px-3 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((lead) => (
                      <tr key={lead.id} className="border-t border-mist align-top">
                        <td className="px-3 py-3 whitespace-nowrap">{lead.updatedAt.slice(0, 16).replace("T", " ")}</td>
                        <td className="px-3 py-3">
                          <span className={`rounded-full px-2 py-1 text-xs font-semibold ${lead.status === "confirmed" ? "bg-teal/15 text-teal" : "bg-yellow/30 text-navy"}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-3 py-3">{lead.name || "—"}</td>
                        <td className="px-3 py-3">{lead.phone || "—"}</td>
                        <td className="px-3 py-3">{lead.email || "—"}</td>
                        <td className="px-3 py-3">{lead.qualification || "—"}</td>
                        <td className="px-3 py-3">{lead.programme || "—"}</td>
                        <td className="px-3 py-3">{lead.contactTime || "—"}</td>
                        <td className="px-3 py-3 text-ink/70">
                          {[lead.nationality, lead.residency, lead.studyMode, lead.timeline, lead.budget, lead.locale].filter(Boolean).join(" · ") || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
