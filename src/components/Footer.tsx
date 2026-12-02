import { ArrowUpRight, Instagram, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { AshvasEmblem } from './AshvasEmblem';
import { BRAND, buildWhatsAppUrl } from '../data/ashvas';

export function Footer() {
  return (
    <footer className="bg-obsidian text-alabaster border-t border-champagne/25">
      {/* Pre-Footer Celebration Banner */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10 pt-16 sm:pt-20">
        <div className="rounded-3xl border border-champagne-light/22 bg-obsidian-soft p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="font-telugu text-base text-champagne-light">
              శుభం భవతు · Planning a Ceremony in Hyderabad?
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.04] text-alabaster">
              Let&apos;s dress your home or hall with fresh florals &amp; heirloom craft.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#planner"
              className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-6 py-3.5 text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              Open Lotus Planner
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! We are planning an upcoming family celebration in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-alabaster/25 bg-obsidian px-5 py-3.5 text-sm font-medium text-alabaster hover:border-champagne-light transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-champagne-light" />
              WhatsApp
            </a>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full border border-alabaster/15 px-5 py-3.5 text-sm font-medium text-alabaster/90 hover:text-champagne-light transition-colors"
            >
              <Phone className="h-4 w-4 text-champagne-light" />
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main 3-Column Footer */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <a href="#top" aria-label="Ashvas Events — Back to top">
            <AshvasEmblem tone="light" />
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-alabaster/70">
            Fresh-flower event decor, handcrafted silver &amp; carved teak cradles,
            opening pearl-shell &amp; lotus name reveals, and venue-safe entry effects—
            styled across Hyderabad.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
            Explore
          </p>
          <ul className="space-y-2.5 text-sm text-alabaster/80">
            <li>
              <a href="#services" className="hover:text-champagne-light transition-colors">
                What We Decorate
              </a>
            </li>
            <li>
              <a href="#work" className="hover:text-champagne-light transition-colors">
                Recent Celebrations
              </a>
            </li>
            <li>
              <a href="#planner" className="hover:text-champagne-light transition-colors">
                Opening Lotus Planner
              </a>
            </li>
            <li>
              <a href="#studio" className="hover:text-champagne-light transition-colors">
                Studio &amp; Booking Steps
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-champagne-light transition-colors">
                Hyderabad Guide &amp; FAQs
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
            Studio Contact
          </p>
          <ul className="space-y-2.5 text-sm text-alabaster/80">
            <li>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="hover:text-champagne-light transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="hover:text-champagne-light transition-colors"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="text-alabaster/65 leading-relaxed">{BRAND.address}</li>
            <li className="pt-1">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-champagne-light hover:underline"
              >
                <Instagram className="h-4 w-4" />
                {BRAND.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-alabaster/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-alabaster/55">
          <p>
            © {new Date().getFullYear()} {BRAND.legalName} · Machabollaram, Hyderabad ·
            Telangana
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-champagne-light/70">
            Fresh Florals · Silver Cradles · Up to 8 Events / Day
          </p>
        </div>
      </div>
    </footer>
  );
}
