"use client";

import { CeltLogo } from "@/components/CeltLogo";
import { useAdvisor } from "@/components/AdvisorProvider";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/assets";

const links = [
  { href: "#programmes", label: "Programmes" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#enquire", label: "Enquire" },
];

export function Header() {
  const { openAdvisor } = useAdvisor();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3 text-white">
          <CeltLogo size={48} className="h-12 w-12 shrink-0" priority />
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-semibold leading-tight sm:text-lg">
              CELT
            </span>
            <span className="hidden truncate text-[11px] tracking-wide text-white/70 sm:block">
              Educational Consultancy Centre
            </span>
          </span>
        </a>
        <nav className="ms-auto hidden items-center gap-5 text-sm font-medium text-white/80 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-gold">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-4">
          <a
            href={WHATSAPP_URL}
            className="hidden rounded-full border border-gold/40 px-3 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-navy sm:inline-flex"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={openAdvisor}
            className="rounded-full bg-gold px-3 py-2 text-sm font-semibold text-navy shadow-[0_8px_24px_rgba(232,160,16,0.28)] transition hover:bg-gold-soft"
          >
            Talk to our Advisor
          </button>
          <a href={`tel:${PHONE_TEL}`} className="sr-only">
            Call CELT
          </a>
        </div>
      </div>
    </header>
  );
}
