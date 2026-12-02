import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';
import {
  BRAND,
  FAQS,
  HYDERABAD_LOCALITIES,
  buildWhatsAppUrl,
} from '../data/ashvas';
import { useReveal } from '../hooks/useReveal';

export function GuideAndFaqSection() {
  const guideReveal = useReveal<HTMLDivElement>();
  const faqReveal = useReveal<HTMLDivElement>();
  const mapReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="faqs"
      className="relative bg-parchment py-20 sm:py-28 border-t border-champagne/25"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10 space-y-20">
        {/* Part 1: Dog-Eared Hyderabad Ceremony Guide Cards */}
        <div
          ref={guideReveal.ref}
          className={`reveal ${guideReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
              05 · Hyderabad Ceremony Guide
            </p>
            <h2 className="font-display text-[clamp(36px,4.8vw,58px)] leading-[1.03] text-obsidian">
              Designed Around{' '}
              <span className="italic text-champagne-dark">
                Real Hyderabad Homes &amp; Halls.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="dog-ear-card rounded-2xl border border-champagne/30 bg-cream p-7 space-y-3 shadow-[0_8px_24px_rgba(22,19,17,0.04)]">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-champagne-dark">
                Home &amp; Apartment Fit
              </p>
              <h3 className="font-display text-3xl text-obsidian leading-tight">
                Compact 8ft Living-Room Engineering
              </h3>
              <p className="text-sm leading-relaxed text-umber">
                Hosting a <strong className="gold-mark font-medium text-obsidian">Barasala</strong>{' '}
                or <strong className="gold-mark font-medium text-obsidian">Sreemantham</strong>{' '}
                at home? We size our self-standing frames to 8ft walls so fresh floral
                arches, carved cradles, and urns fit cleanly without drilling walls or
                crowding seating.
              </p>
            </article>

            <article className="dog-ear-card rounded-2xl border border-champagne/30 bg-cream p-7 space-y-3 shadow-[0_8px_24px_rgba(22,19,17,0.04)]">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-champagne-dark">
                Banquet &amp; Function Halls
              </p>
              <h3 className="font-display text-3xl text-obsidian leading-tight">
                Grand Stages, Reveals &amp; Entry Effects
              </h3>
              <p className="text-sm leading-relaxed text-umber">
                For larger gatherings, we build full-width crescent rose arches,
                suspended chandeliers, silver jhula stages,{' '}
                <strong className="gold-mark font-medium text-obsidian">
                  opening lotus &amp; pearl-shell reveals
                </strong>
                , and crew-timed indoor cold pyro with low-lying cloud fog.
              </p>
            </article>

            <article className="dog-ear-card rounded-2xl border border-champagne/30 bg-cream p-7 space-y-4 shadow-[0_8px_24px_rgba(22,19,17,0.04)]">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-champagne-dark">
                Service Coverage
              </p>
              <h3 className="font-display text-3xl text-obsidian leading-tight">
                Across Hyderabad &amp; Secunderabad
              </h3>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {HYDERABAD_LOCALITIES.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-champagne/30 bg-alabaster px-2.5 py-1 text-[11.5px] text-umber"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>

        {/* Part 2: Parent & Host FAQs (<details> Accordion) */}
        <div
          ref={faqReveal.ref}
          className={`reveal ${faqReveal.visible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 items-start`}
        >
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
              Common Questions
            </p>
            <h3 className="font-display text-4xl sm:text-5xl leading-[1.04] text-obsidian">
              Everything Families Ask Before Booking.
            </h3>
            <p className="text-sm leading-relaxed text-umber">
              Have a specific apartment wall measurement, muhurtham timing, or venue
              guideline? Message us directly and we&apos;ll help right away.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I have a quick question about styling an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-obsidian bg-obsidian px-5 py-3 text-xs sm:text-sm font-medium text-alabaster hover:bg-champagne-dark hover:border-champagne-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-champagne-light" />
              Ask on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-champagne/30 rounded-3xl border border-champagne/30 bg-cream px-6 sm:px-8 shadow-[0_10px_30px_rgba(22,19,17,0.04)]">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="faq-item group py-5 sm:py-6"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left focus:outline-none">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-champagne-dark shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-2xl sm:text-[26px] leading-snug text-obsidian group-hover:text-champagne-dark transition-colors">
                      {faq.question}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="faq-plus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-champagne/45 text-champagne-dark transition-all duration-300"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3.5 pl-7 pr-4 text-[14.5px] leading-relaxed text-umber">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Part 3: Studio Location Map & Direct Contact */}
        <div
          id="contact"
          ref={mapReveal.ref}
          className={`reveal ${mapReveal.visible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch`}
        >
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl border border-champagne/30 bg-cream p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
                Visit or Reach Our Studio
              </p>
              <h3 className="font-display text-4xl text-obsidian leading-tight">
                {BRAND.name}
              </h3>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-umber">
                {BRAND.legalName}
              </p>
            </div>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-champagne-dark shrink-0 mt-1" />
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-umber">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-0.5 font-medium text-obsidian">
                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="hover:text-champagne-dark transition-colors"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-champagne-dark shrink-0 mt-1" />
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-umber">
                    Email
                  </dt>
                  <dd className="mt-0.5 font-medium text-obsidian">
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="hover:text-champagne-dark transition-colors"
                    >
                      {BRAND.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-champagne-dark shrink-0 mt-1" />
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-umber">
                    Studio Address
                  </dt>
                  <dd className="mt-0.5 text-obsidian/90 leading-relaxed">
                    {BRAND.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="h-4 w-4 text-champagne-dark shrink-0 mt-1" />
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-umber">
                    Instagram
                  </dt>
                  <dd className="mt-0.5 font-medium text-obsidian">
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-champagne-dark transition-colors"
                    >
                      {BRAND.instagramHandle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-champagne/50 bg-alabaster px-4 py-2.5 text-xs font-medium text-obsidian hover:border-obsidian transition-colors"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Ashvas Events! I would like to schedule a consultation or visit the Machabollaram studio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2.5 text-xs font-medium text-alabaster hover:bg-champagne-dark transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-champagne-light" />
                Message Studio
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-champagne/30 bg-sand min-h-[340px] shadow-[0_10px_30px_rgba(22,19,17,0.05)]">
            <iframe
              title="Ashvas Events Studio Location — Machabollaram, Hyderabad"
              src={BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[340px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
