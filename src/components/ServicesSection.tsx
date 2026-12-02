import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Maximize2,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  type CeremonyId,
  type ServiceItem,
} from '../data/ashvas';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onSelectForPlanner: (ceremonyId: CeremonyId) => void;
}

export function ServicesSection({ onSelectForPlanner }: ServicesSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % SERVICES.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + SERVICES.length) % SERVICES.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  const activeService: ServiceItem | null =
    activeIndex !== null ? SERVICES[activeIndex] : null;

  return (
    <section id="services" className="relative bg-alabaster py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div
          ref={headerReveal.ref}
          className={`reveal ${headerReveal.visible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-14 border-b border-champagne/25`}
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
              01 · What We Decorate
            </p>
            <h2 className="font-display text-[clamp(38px,5vw,64px)] leading-[1.02] text-obsidian">
              Styled for Warmth,{' '}
              <span className="italic text-champagne-dark">Built to Your Space.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15.5px] leading-relaxed text-umber max-w-md lg:ml-auto">
              From intimate Telugu cradle ceremonies and Sreemantham blessings in your
              living room to grand floral banquet stages across Hyderabad.
            </p>
          </div>
        </div>

        {/* 6 Editorial Service Cards — Every Single Service Has Crisp Real Photography */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              reverse={index % 2 === 1}
              onInspect={() => setActiveIndex(index)}
              onPlan={() => onSelectForPlanner(service.id)}
            />
          ))}
        </div>
      </div>

      {/* Native <dialog> Lookbook Detail Modal (Cycling 01 / 06) */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setActiveIndex(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveIndex(null);
        }}
        aria-label={activeService ? `${activeService.title} details` : 'Service details'}
        className="m-auto w-[min(94vw,980px)] max-h-[90svh] overflow-y-auto rounded-3xl border border-champagne/30 bg-alabaster p-0 text-obsidian shadow-2xl"
      >
        {activeService && activeIndex !== null && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Photo Pane — Edge-to-Edge Fill Without Letterbox Gaps */}
            <div className="relative md:col-span-6 aspect-[16/11] md:aspect-auto md:min-h-[460px] overflow-hidden bg-obsidian">
              <img
                src={activeService.image}
                alt={activeService.imageAlt}
                className="h-full w-full md:absolute md:inset-0 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/35 via-transparent to-obsidian/20 pointer-events-none" />
              <div className="absolute top-4 left-4 rounded-full bg-obsidian/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] uppercase text-champagne-light">
                {activeService.number} / 0{SERVICES.length}
              </div>
            </div>

            {/* Content Pane */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-dark">
                      {activeService.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-3xl sm:text-4xl text-obsidian leading-tight">
                      {activeService.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close service preview"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne/35 bg-cream text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 inline-flex items-center rounded-full bg-parchment px-3 py-1 font-mono text-[11px] text-umber">
                  Space fit: {activeService.spaceFit}
                </div>

                <p className="mt-4 text-[15px] font-medium text-obsidian leading-snug">
                  {activeService.lead}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-umber">
                  {activeService.body}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activeService.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2.5 text-sm text-obsidian"
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/18 text-champagne-dark">
                        <Check className="h-3 w-3" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-champagne/25">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const id = activeService.id;
                      setActiveIndex(null);
                      onSelectForPlanner(id);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-xs sm:text-sm font-medium text-alabaster hover:bg-champagne-dark transition-colors"
                  >
                    <Sparkles className="h-4 w-4 text-champagne-light" />
                    Plan in Lotus Wizard
                  </button>
                  <a
                    href={buildWhatsAppUrl(activeService.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne/50 bg-cream px-5 py-3 text-xs sm:text-sm font-medium text-obsidian hover:border-obsidian transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-champagne-dark" />
                    WhatsApp
                  </a>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-umber">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + SERVICES.length) % SERVICES.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 hover:text-obsidian transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % SERVICES.length)}
                    className="inline-flex items-center gap-1.5 hover:text-obsidian transition-colors"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function ServiceRow({
  service,
  reverse,
  onInspect,
  onPlan,
}: {
  service: ServiceItem;
  reverse: boolean;
  onInspect: () => void;
  onPlan: () => void;
}) {
  const rowReveal = useReveal<HTMLElement>();

  return (
    <article
      ref={rowReveal.ref}
      className={`reveal ${rowReveal.visible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
    >
      {/* Photo Column */}
      <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
        <button
          type="button"
          onClick={onInspect}
          aria-label={`Inspect ${service.title} photo and highlights`}
          className="group relative block w-full overflow-hidden rounded-2xl bg-sand aspect-[16/11] text-left shadow-[0_14px_40px_rgba(22,19,17,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className={`h-full w-full object-cover ${service.imagePosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="rounded-full bg-obsidian/75 backdrop-blur-md px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-champagne-light">
              {service.number}
            </span>
            <span className="rounded-full bg-alabaster/92 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-obsidian">
              {service.spaceFit}
            </span>
          </div>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-alabaster/95 px-3.5 py-1.5 text-xs font-medium text-obsidian opacity-90 sm:opacity-0 sm:translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <Maximize2 className="h-3.5 w-3.5 text-champagne-dark" />
            Quick Look
          </span>
        </button>
      </div>

      {/* Editorial Copy Column */}
      <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
        <div className="space-y-2">
          <p className="font-mono text-[11.5px] tracking-[0.18em] uppercase text-champagne-dark">
            {service.subtitle}
          </p>
          <h3 className="font-display text-[clamp(32px,3.6vw,48px)] leading-[1.06] text-obsidian">
            {service.title}
          </h3>
        </div>

        <p className="text-[16.5px] font-medium leading-snug text-obsidian/90">
          {service.lead}
        </p>

        <p className="text-[15px] leading-relaxed text-umber">{service.body}</p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {service.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[13.5px] text-obsidian/90"
            >
              <span className="mt-1 text-champagne-dark text-xs" aria-hidden="true">
                ✦
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3 pt-3">
          <a
            href={buildWhatsAppUrl(service.whatsappPrompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-3 text-[13px] font-medium text-alabaster transition-all hover:bg-champagne-dark"
          >
            <MessageCircle className="h-4 w-4 text-champagne-light" />
            {service.ctaLabel}
          </a>

          <button
            type="button"
            onClick={onPlan}
            className="inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-cream px-5 py-3 text-[13px] font-medium text-obsidian transition-all hover:border-obsidian hover:bg-parchment"
          >
            <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
            Plan in Lotus Wizard →
          </button>
        </div>
      </div>
    </article>
  );
}
