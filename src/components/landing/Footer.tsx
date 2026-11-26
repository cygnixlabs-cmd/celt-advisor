import { CeltLogo } from "@/components/CeltLogo";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/assets";
import { site } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-3">
            <CeltLogo size={64} className="h-16 w-16" />
            <span className="font-display text-lg font-semibold leading-tight">{site.name}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{site.tagline}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Visit</h2>
          <p className="mt-3 text-sm leading-7 text-white/80">{site.address}</p>
          <p className="mt-2 text-sm leading-7 text-white/70">{site.hours}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="hover:text-gold" href={`tel:${PHONE_TEL}`}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a className="hover:text-gold" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a className="hover:text-gold" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a className="hover:text-gold" href={site.instagram} target="_blank" rel="noreferrer">
                Instagram {site.instagramHandle}
              </a>
            </li>
            <li>
              <a className="hover:text-gold" href={site.website} target="_blank" rel="noreferrer">
                ccc-edu.org
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/45">
        © {new Date().getFullYear()} {site.name}. Education you can believe in.
      </p>
    </footer>
  );
}
