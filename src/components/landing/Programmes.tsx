"use client";

import { useState } from "react";
import { programmeGroups } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";
import { TiltCard } from "@/components/landing/TiltCard";
import { useAdvisor } from "@/components/AdvisorProvider";

export function Programmes() {
  const [active, setActive] = useState(programmeGroups[0].id);
  const group = programmeGroups.find((g) => g.id === active) ?? programmeGroups[0];
  const { openAdvisor } = useAdvisor();

  return (
    <section id="programmes" className="bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Programmes</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Qualifications listed on ccc-edu.org</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">
            Grouped by level, with the awarding universities and details exactly as published. A counsellor confirms what is open this intake, and the fee, before you enrol.
          </p>
        </Reveal>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Programme levels">
          {programmeGroups.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              onClick={() => setActive(item.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                item.id === active ? "bg-gold text-navy" : "border border-white/15 text-white/80 hover:border-gold hover:text-gold"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <Reveal className="mt-8" key={group.id}>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">{group.kicker}</p>
          <p className="mt-2 max-w-3xl text-[15px] leading-7 text-white/75">{group.intro}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {group.programmes.map((prog) => (
              <TiltCard
                key={prog.name}
                className="rounded-3xl border border-white/10 bg-navy/80 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
              >
                {prog.meta && <p className="text-xs font-semibold uppercase tracking-wider text-gold">{prog.meta}</p>}
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug">{prog.name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{prog.detail}</p>
              </TiltCard>
            ))}
          </div>
          <button
            type="button"
            onClick={openAdvisor}
            className="mt-8 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-soft"
          >
            Ask the advisor which pathway fits you
          </button>
        </Reveal>
      </div>
    </section>
  );
}
