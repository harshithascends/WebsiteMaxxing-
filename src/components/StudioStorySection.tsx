import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BOOKING_STEPS, BRAND, buildWhatsAppUrl } from '../data/ashvas';
import { useReveal } from '../hooks/useReveal';

export function StudioStorySection() {
  const archReveal = useReveal<HTMLDivElement>();
  const storyReveal = useReveal<HTMLDivElement>();
  const stepsReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="studio"
      className="relative bg-alabaster py-20 sm:py-28 border-t border-champagne/25"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Top Editorial Studio Story with Arch Portrait Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Arched Portrait Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              ref={archReveal.ref}
              className={`arch-frame ${archReveal.visible ? 'is-visible' : ''} w-full max-w-[390px]`}
            >
              <div className="arch-media relative aspect-[4/5] bg-sand shadow-[0_24px_60px_rgba(22,19,17,0.14)]">
                <img
                  src="/images/client/cradle-crescent-home.jpg"
                  alt="Crescent moon hanging home cradle styled by Ashvas Events in Hyderabad"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-alabaster/25 bg-obsidian/78 backdrop-blur-md px-4 py-3 text-alabaster">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-champagne-light">
                    {BRAND.legalName}
                  </p>
                  <p className="mt-0.5 text-xs text-alabaster/85 inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-champagne-light shrink-0" />
                    Machabollaram Studio · Hyderabad
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Authentic Craft Narrative */}
          <div
            ref={storyReveal.ref}
            className={`reveal ${storyReveal.visible ? 'is-visible' : ''} lg:col-span-7 space-y-6`}
          >
            <div className="space-y-3">
              <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
                04 · Our Studio &amp; Craft
              </p>
              <h2 className="font-display text-[clamp(38px,4.8vw,62px)] leading-[1.03] text-obsidian">
                Thoughtful Styling for{' '}
                <span className="italic text-champagne-dark">
                  Family Milestones That Stay With You.
                </span>
              </h2>
            </div>

            <p className="text-[16px] leading-relaxed text-obsidian/90">
              At <strong className="gold-mark font-medium">Ashvas Events</strong> (
              {BRAND.legalName}), we specialize in fresh-flower event decor, handcrafted
              silver and carved wooden cradles, opening-shell and lotus name reveals, and
              calm, indoor-safe atmospheric entries across Hyderabad.
            </p>

            <p className="text-[15px] leading-relaxed text-umber">
              Family ceremonies run on sacred muhurtham clocks—not approximations. From
              measuring an 8ft apartment living room so elders sit comfortably, to
              sourcing fresh malli jasmine at dawn and rigging gold jali arches in a
              banquet hall, our Machabollaram crew treats every home and venue with quiet
              discipline.
            </p>

            <blockquote className="border-l-2 border-champagne pl-5 py-1">
              <p className="font-display text-2xl sm:text-[27px] italic leading-snug text-obsidian">
                &ldquo;{BRAND.dailyCapNote}&rdquo;
              </p>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-champagne/30 bg-cream p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-champagne-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-obsidian">
                    Capped at 8 Events / Day
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-umber">
                    Dedicated crew supervision on every cradle, floral frame, and entry
                    cue—never rushed.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-champagne/30 bg-cream p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-champagne-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-obsidian">
                    Pre-Muhurtham Ready
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-umber">
                    Fresh flowers, warm lighting, and stage framing completed well ahead
                    of your auspicious window.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How Booking Works — 3-Step Horizontal Rhythm */}
        <div
          ref={stepsReveal.ref}
          className={`reveal ${stepsReveal.visible ? 'is-visible' : ''} mt-20 sm:mt-24 pt-16 border-t border-champagne/25`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
                How Booking Works
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-5xl text-obsidian">
                Three Calm Steps to Your Celebration.
              </h3>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to check date availability for an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-end rounded-full bg-obsidian px-5 py-3 text-xs sm:text-sm font-medium text-alabaster hover:bg-champagne-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-champagne-light" />
              Check Date Availability
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-champagne/30 bg-cream p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(22,19,17,0.04)]"
              >
                <span className="font-display text-5xl leading-none text-champagne">
                  {item.step}
                </span>
                <div className="space-y-2">
                  <h4 className="font-display text-[26px] leading-snug text-obsidian">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-umber">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
