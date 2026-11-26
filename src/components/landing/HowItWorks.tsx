import { processSteps } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";

export function HowItWorks() {
  return (
    <section id="process" className="bg-cream text-navy">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">Advisory process</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">How it works</h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <Reveal key={step.n}>
              <li className="relative h-full rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_16px_40px_rgba(7,11,36,0.07)]">
                <span className="font-display text-4xl font-semibold text-gold">{step.n}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/75">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
