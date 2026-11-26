"use client";

import { useState } from "react";
import { EMAIL, WHATSAPP_NUMBER } from "@/lib/assets";
import { interests, levels } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";
import { useAdvisor } from "@/components/AdvisorProvider";

type FormState = {
  name: string;
  phone: string;
  email: string;
  level: string;
  audience: string;
  interest: string;
};

const empty: FormState = { name: "", phone: "", email: "", level: "", audience: "", interest: "" };

function message(data: FormState) {
  return [
    "CELT Advisor enquiry",
    data.name && `Name: ${data.name}`,
    data.phone && `WhatsApp: ${data.phone}`,
    data.email && `Email: ${data.email}`,
    data.audience && `I am: ${data.audience}`,
    data.level && `Current level: ${data.level}`,
    data.interest && `Interest: ${data.interest}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function LeadForm() {
  const [data, setData] = useState<FormState>(empty);
  const [error, setError] = useState("");
  const { openAdvisor } = useAdvisor();

  function update(key: keyof FormState, value: string) {
    setData((curr) => ({ ...curr, [key]: value }));
  }

  function valid() {
    if (!data.name.trim() || !data.phone.trim()) {
      setError("Please share your name and WhatsApp number so a counsellor can follow up.");
      return false;
    }
    setError("");
    return true;
  }

  function whatsapp(e: React.FormEvent) {
    e.preventDefault();
    if (!valid()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message(data))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function email(e: React.MouseEvent) {
    e.preventDefault();
    if (!valid()) return;
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent("CELT Advisor enquiry")}&body=${encodeURIComponent(message(data))}`;
    window.location.href = href;
  }

  return (
    <section id="enquire" className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 hero-aurora opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Next step</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">Start a conversation with CELT</h2>
          <p className="mt-4 max-w-md text-base leading-8 text-white/75">
            Tell us a little about the student. We will open WhatsApp or an email to info@ccc-edu.org with your details, and a counsellor will follow up. You can also talk with the advisor here first.
          </p>
          <button
            type="button"
            onClick={openAdvisor}
            className="mt-6 rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold hover:text-navy"
          >
            Open the advisor chat
          </button>
        </Reveal>

        <Reveal>
          <form
            onSubmit={whatsapp}
            className="rounded-[28px] border border-white/10 bg-navy-deep/80 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm sm:col-span-1">
                <span>Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={data.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="field"
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span>WhatsApp / phone</span>
                <input
                  required
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={data.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="field"
                />
              </label>
              <label className="grid gap-1.5 text-sm sm:col-span-2">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="field"
                />
              </label>
              <label className="grid gap-1.5 text-sm">
                <span>Current level of study</span>
                <select
                  name="level"
                  value={data.level}
                  onChange={(e) => update("level", e.target.value)}
                  className="field"
                >
                  <option value="">Select…</option>
                  {levels.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm">
                <span>I am</span>
                <select
                  name="audience"
                  value={data.audience}
                  onChange={(e) => update("audience", e.target.value)}
                  className="field"
                >
                  <option value="">Select…</option>
                  <option value="the student">The student</option>
                  <option value="a parent or guardian">A parent or guardian</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-sm sm:col-span-2">
                <span>Interest</span>
                <select
                  name="interest"
                  value={data.interest}
                  onChange={(e) => update("interest", e.target.value)}
                  className="field"
                >
                  <option value="">Select…</option>
                  {interests.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {error && <p className="mt-3 text-sm text-gold-soft">{error}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-soft">
                Send on WhatsApp
              </button>
              <button
                type="button"
                onClick={email}
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold"
              >
                Email info@ccc-edu.org
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
