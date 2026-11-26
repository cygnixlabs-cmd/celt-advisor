import { partners, whyPoints } from "@/lib/site-content";
import { Reveal } from "@/components/landing/Reveal";

export function WhyCelt() {
  return (
    <section id="why" className="bg-white text-navy">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">Why CELT</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Advice you can take into the next intake</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {whyPoints.map((item) => (
            <Reveal key={item.title}>
              <article className="h-full border-s-4 border-gold bg-cream ps-5 pe-4 py-5">
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-ink/75">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <h3 className="font-display text-2xl font-semibold">Partners and awarding bodies listed on the site</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {partners.map((name) => (
              <li
                key={name}
                className="rounded-full border border-navy/15 bg-cream px-4 py-2 text-sm font-medium text-navy"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
