import { milestones } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";

export function StatsStrip() {
  return (
    <section aria-label="Milestones" className="border-y border-gold/25 bg-navy">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-gold/15 sm:grid-cols-3 lg:grid-cols-6">
        {milestones.map((item) => (
          <Reveal key={item.label}>
            <div className="bg-navy px-4 py-7 text-center">
              <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">{item.value}</p>
              <p className="mt-2 text-xs font-medium leading-5 text-white/75 sm:text-sm">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto max-w-6xl px-4 py-3 text-center text-[11px] leading-5 text-white/45 sm:px-6">
        18+ years is stated at CELT’s request. The other figures are published on ccc-edu.org.
      </p>
    </section>
  );
}
