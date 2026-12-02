import { ArrowDownRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/ashvas';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[92svh] w-full overflow-hidden bg-obsidian text-alabaster flex flex-col justify-end pt-28 pb-12 sm:pb-16 lg:pb-20"
    >
      {/* Signature Real Client Stage Photo — framed cleanly to remove top-right corner camera */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/client/grand-crescent-chandelier-stage.jpg"
          alt="Fresh blush and ivory rose crescent floral stage with suspended crystal chandeliers styled by Ashvas Events in Hyderabad"
          className="h-full w-full object-cover object-[50%_58%] scale-[1.05]"
          fetchPriority="high"
        />
        {/* Rich multi-stop warm obsidian scrim guarantees crisp WCAG contrast over ivory florals & sofa */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,19,17,0.62) 0%, rgba(22,19,17,0.22) 34%, rgba(22,19,17,0.68) 68%, rgba(22,19,17,0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 15% 88%, rgba(22,19,17,0.72) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Telugu accent, Display Headline & Positioning */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-champagne-light/30 bg-obsidian/55 backdrop-blur-md px-4 py-1.5">
              <span className="font-telugu text-[15px] text-champagne-light leading-none">
                అశ్వస్ · హైదరాబాద్
              </span>
              <span className="h-3 w-px bg-champagne-light/35" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-alabaster/85">
                Fresh Floral Decor &amp; Silver Cradles
              </span>
            </div>

            <h1 className="font-display text-[clamp(48px,7vw,92px)] leading-[0.96] tracking-[-0.015em] text-alabaster drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              Moments Made{' '}
              <span className="italic text-champagne-light">Extraordinary</span>
              <span className="text-champagne">.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-[17px] leading-relaxed text-alabaster/88">
              Fresh flower stages, handcrafted silver &amp; carved teak cradles,
              opening-shell &amp; lotus name reveals, and warm family setups—styled
              across Hyderabad from intimate 8ft living rooms to grand banquet halls.
            </p>
          </div>

          {/* Right: Focused Action Stack (Clean Single-Line Pills on All Viewports) */}
          <div className="lg:col-span-5 flex flex-col items-stretch sm:items-start lg:items-end gap-3">
            <a
              href="#planner"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-champagne-light px-7 py-4 text-sm font-semibold text-obsidian shadow-[0_12px_36px_rgba(196,155,84,0.32)] transition-all hover:bg-alabaster hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-obsidian transition-transform group-hover:rotate-12" />
              <span>Plan With Opening Lotus</span>
              <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello Ashvas Events! I would like to plan an upcoming celebration in Hyderabad.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-alabaster/30 bg-obsidian/65 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-alabaster transition-all hover:border-champagne-light hover:bg-obsidian/85"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-champagne-light" />
                WhatsApp
              </a>

              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-alabaster/20 bg-alabaster/10 backdrop-blur-md px-5 py-3.5 text-sm font-medium text-alabaster transition-all hover:bg-alabaster/20"
              >
                <Phone className="h-4 w-4 shrink-0 text-champagne-light" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Authentic Craftsmanship Bar (Zero Fake Stats) */}
        <div className="mt-10 pt-6 border-t border-alabaster/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-[13px] text-alabaster/80">
          <div className="flex items-center gap-2.5">
            <span className="text-champagne-light" aria-hidden="true">✦</span>
            <span>100% fresh dawn malli jasmine, roses &amp; natural foliage</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-champagne-light" aria-hidden="true">✦</span>
            <span>Proportioned for 8ft apartment walls &amp; banquet stages</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-champagne-light" aria-hidden="true">✦</span>
            <span>Capped at 8 setups/day across Hyderabad for personal care</span>
          </div>
        </div>
      </div>
    </section>
  );
}
