import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  BRAND,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  buildWhatsAppUrl,
  type PortfolioCategory,
} from '../data/ashvas';
import { useReveal } from '../hooks/useReveal';

export function PortfolioSection() {
  const headerReveal = useReveal<HTMLDivElement>();
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<PortfolioCategory, number> = {
      All: PORTFOLIO_ITEMS.length,
      'Cradle Ceremonies': 0,
      'Baby Showers': 0,
      Engagements: 0,
      'Traditional & Reveals': 0,
    };
    for (const item of PORTFOLIO_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIdx !== null) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null
            ? 0
            : (i - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filteredItems.length]);

  const activeItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] ?? null : null;

  return (
    <section
      id="work"
      className="relative bg-parchment py-20 sm:py-28 border-t border-champagne/25"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          ref={headerReveal.ref}
          className={`reveal ${headerReveal.visible ? 'is-visible' : ''} flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-champagne/30`}
        >
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-[11.5px] tracking-[0.2em] uppercase text-champagne-dark">
              02 · Recent Celebrations
            </p>
            <h2 className="font-display text-[clamp(38px,5vw,64px)] leading-[1.02] text-obsidian">
              Real Homes &amp; Stages{' '}
              <span className="italic text-champagne-dark">Across Hyderabad.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-umber">
              Every photograph below is from our own client ceremonies—styled with fresh
              flowers, handcrafted cradles, and thoughtful lighting.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-champagne/50 bg-cream px-5 py-2.5 text-xs font-medium tracking-[0.08em] uppercase text-obsidian hover:border-obsidian transition-colors"
          >
            <Instagram className="h-4 w-4 text-champagne-dark" />
            {BRAND.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter celebrations by category"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-obsidian text-alabaster shadow-sm'
                    : 'border border-champagne/35 bg-cream/85 text-obsidian/80 hover:border-obsidian hover:text-obsidian'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10.5px] ${
                    active ? 'text-champagne-light' : 'text-champagne-dark'
                  }`}
                >
                  {String(categoryCounts[cat]).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Normalized Editorial Bento Grid — Consistent Proportions, Zero Ragged Gaps */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isHeroBento =
              selectedCategory === 'All' && idx === 0;
            const isPortraitCard = item.aspect === 'portrait';

            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-champagne/25 bg-cream shadow-[0_10px_30px_rgba(22,19,17,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(22,19,17,0.1)] ${
                  isHeroBento ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`relative block w-full overflow-hidden bg-sand text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                    isHeroBento
                      ? 'aspect-[16/9]'
                      : isPortraitCard
                        ? 'aspect-[4/3] sm:aspect-[4/3]'
                        : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} by Ashvas Events`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      isPortraitCard
                        ? 'object-[50%_38%]'
                        : item.id === 'grand-crescent-chandelier'
                          ? 'object-[50%_58%] scale-[1.04]'
                          : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-75" />

                  <div className="absolute top-3.5 left-3.5">
                    <span className="rounded-full bg-obsidian/72 backdrop-blur-md px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-champagne-light">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5 rounded-full bg-alabaster/95 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-obsidian opacity-90 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View Fullscreen ↗
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-champagne-dark">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </p>
                    <h3 className="mt-1 font-display text-[25px] leading-tight text-obsidian">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="text-left hover:text-champagne-dark transition-colors"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-umber line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-champagne/20">
                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-parchment px-2.5 py-0.5 text-[11px] text-umber"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello Ashvas Events! I loved the "${item.title}" (${item.category}) setup in your portfolio and would like to inquire about styling something similar.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian hover:text-champagne-dark transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-champagne-dark" />
                      Ask
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Lookbook & Instagram Banner */}
        <div className="mt-12 rounded-3xl border border-champagne/30 bg-obsidian p-7 sm:p-10 text-alabaster flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
              Live Portfolio &amp; Daily Setups
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
              See this week&apos;s fresh installations on Instagram.
            </h3>
            <p className="text-sm text-alabaster/75">
              Need more references for a specific color palette, 8ft apartment wall, or
              silver cradle style? Ask us for our curated WhatsApp lookbook.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-5 py-3 text-xs sm:text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
            >
              <Instagram className="h-4 w-4" />
              Open Instagram
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! Could you please share your latest celebration lookbook photos on WhatsApp?'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-alabaster/25 bg-obsidian-soft px-5 py-3 text-xs sm:text-sm font-medium text-alabaster hover:border-champagne-light transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-champagne-light" />
              Request Lookbook
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Dark Lightbox <dialog> with Thumbnail Strip */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setLightboxIdx(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIdx(null);
        }}
        aria-label={activeItem ? activeItem.title : 'Celebration lightbox'}
        className="m-0 h-svh max-h-none w-screen max-w-none bg-obsidian/96 p-0 text-alabaster"
      >
        {activeItem && lightboxIdx !== null && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-6 lg:p-8">
            {/* Top Bar */}
            <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.16em] text-champagne-light">
                  {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="h-3.5 w-px bg-alabaster/20" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster/75">
                  {activeItem.category} · {activeItem.location}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close fullscreen gallery"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-alabaster/25 bg-obsidian-soft text-alabaster hover:border-champagne-light hover:text-champagne-light transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Stage Photo + Details */}
            <div className="mx-auto my-4 grid w-full max-w-[1280px] flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="relative lg:col-span-8 flex h-full max-h-[58svh] lg:max-h-[66svh] items-center justify-center rounded-2xl bg-black/40 overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-full max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Previous setup"
                  className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/20 bg-obsidian/75 backdrop-blur-md text-alabaster hover:border-champagne-light transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % filteredItems.length)
                  }
                  aria-label="Next setup"
                  className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/20 bg-obsidian/75 backdrop-blur-md text-alabaster hover:border-champagne-light transition-colors"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <h3 className="font-display text-3xl sm:text-4xl leading-tight text-alabaster">
                  {activeItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-alabaster/80">
                  {activeItem.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeItem.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-champagne-light/30 bg-champagne/10 px-3 py-1 text-xs text-champagne-light"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="pt-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ashvas Events! I would like to inquire about the "${activeItem.title}" (${activeItem.category}) setup from your gallery.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-champagne-light px-6 py-3.5 text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire About This Exact Look
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Thumbnail Strip */}
            <div className="mx-auto w-full max-w-[1280px] pt-3 border-t border-alabaster/12">
              <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto py-1">
                {filteredItems.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Jump to ${thumb.title}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      idx === lightboxIdx
                        ? 'border-champagne-light opacity-100 scale-105'
                        : 'border-transparent opacity-45 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={thumb.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
