"use client";

import { CeltLogo } from "@/components/CeltLogo";
import { useAdvisor } from "@/components/AdvisorProvider";
import { HeroVisual } from "@/components/landing/HeroVisual";
import { site } from "@/lib/site-content";
import { WHATSAPP_URL } from "@/lib/assets";

export function Hero() {
  const { openAdvisor } = useAdvisor();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="pointer-events-none absolute inset-0 hero-aurora" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 lg:py-16">
        <div className="relative z-10">
          <div className="mb-6 flex items-center gap-4">
            <CeltLogo size={96} className="h-20 w-20 sm:h-24 sm:w-24" priority />
            <p className="font-display text-xl font-semibold leading-tight text-white sm:text-2xl">
              {site.name}
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Hawally, Kuwait · Trusted education advisory
          </p>
          <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-[1.12] text-balance sm:text-5xl lg:text-6xl">
            {site.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
            {site.subhead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openAdvisor}
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-[0_12px_32px_rgba(232,160,16,0.35)] transition hover:bg-gold-soft"
            >
              Talk to our Advisor
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
            >
              WhatsApp us
            </a>
          </div>
          <p className="mt-6 text-sm text-white/60">{site.tagline}</p>
        </div>
        <div className="relative z-10">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
