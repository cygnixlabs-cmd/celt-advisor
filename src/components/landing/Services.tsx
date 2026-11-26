import { services } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";
import { TiltCard } from "@/components/landing/TiltCard";

export function Services() {
  return (
    <section id="services" className="bg-cream text-navy">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">Consultancy</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">What CELT does</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-ink/75">
            Four lines of advice and study support from the Hawally centre, so students and parents can choose a path that matches their certificates and goals.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map((item) => (
            <Reveal key={item.title}>
              <TiltCard className="h-full rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_18px_50px_rgba(7,11,36,0.08)]">
                <div className="mb-4 h-1 w-12 rounded-full bg-gold" />
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink/75">{item.body}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
