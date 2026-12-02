'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  buildWhatsAppUrl,
  type PortfolioCategory,
} from '@/data/ashvas';

gsap.registerPlugin(ScrollTrigger);

const SHORT_LABELS: Record<PortfolioCategory, string> = {
  All: 'All',
  'Cradle Ceremonies': 'Cradles',
  'Baby Showers': 'Showers',
  Engagements: 'Engagements',
  'Traditional & Reveals': 'Reveals',
};

export function CompactWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [category, setCategory] = useState<PortfolioCategory>('All');
  const [expanded, setExpanded] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const visibleItems = expanded ? filtered : filtered.slice(0, 6);

  // Subtle GPU-only image scale-in on scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-card-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [category, expanded]);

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
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % filtered.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-t border-[rgba(14,15,20,0.1)] bg-[#F2EEE6] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        {/* Compact Header + Quiet Text Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-8 border-b border-[rgba(14,15,20,0.1)]">
          <h2 className="font-editorial text-[clamp(34px,4.5vw,54px)] leading-[0.98] tracking-[-0.03em] text-[#0E0F14]">
            Selected <span className="italic text-[#B58E43]">Work</span>
          </h2>

          <div
            role="tablist"
            aria-label="Filter gallery"
            className="flex flex-wrap items-center gap-5 text-[12.5px]"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setExpanded(false);
                    setLightboxIdx(null);
                  }}
                  className={`pb-0.5 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#0E0F14] font-medium border-b border-[#0E0F14]'
                      : 'text-[#6C6D74] hover:text-[#0E0F14]'
                  }`}
                >
                  {SHORT_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-Column Curated Grid (6 by Default to Keep Page Short) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="work-card-reveal group flex flex-col gap-2.5"
            >
              <button
                type="button"
                data-cursor="VIEW"
                onClick={() => setLightboxIdx(idx)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCD5C7] text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B58E43]"
              >
                <Image
                  src={item.image}
                  alt={`${item.title} by Ashvas Events`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    item.aspect === 'portrait'
                      ? 'object-[50%_38%]'
                      : item.id === 'grand-crescent-chandelier'
                        ? 'object-[50%_58%] scale-[1.05]'
                        : 'object-center'
                  }`}
                />
              </button>

              <figcaption className="flex items-baseline justify-between gap-3">
                <span className="font-editorial text-[20px] leading-snug text-[#0E0F14] tracking-[-0.015em]">
                  {item.title}
                </span>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-[#6C6D74]">
                  {SHORT_LABELS[item.category]}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Quiet Expand Toggle (Avoids Endless Scrolling Unless Requested) */}
        {filtered.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="minimal-link text-[12px] uppercase tracking-[0.14em] text-[#0E0F14] cursor-pointer"
            >
              {expanded ? 'Show Less' : `View All ${filtered.length} Setups`}
            </button>
          </div>
        )}
      </div>

      {/* Minimal Fullscreen Dark Lightbox */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setLightboxIdx(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIdx(null);
        }}
        aria-label={activeItem ? activeItem.title : 'Gallery preview'}
        className="m-0 h-svh max-h-none w-screen max-w-none bg-[#0B1026]/96 p-0 text-[#F5EFE6]"
      >
        {activeItem && lightboxIdx !== null && (
          <div className="flex h-full flex-col justify-between p-5 sm:p-8">
            <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
              <span className="text-xs tracking-[0.16em] uppercase text-[#E6BD63]">
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(filtered.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F5EFE6]/20 text-[#F5EFE6] hover:border-[#E6BD63] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto my-4 grid w-full max-w-[1200px] flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="relative lg:col-span-8 flex h-full max-h-[60svh] items-center justify-center bg-black/30">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 65vw"
                  className="object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + filtered.length) % filtered.length
                    )
                  }
                  aria-label="Previous"
                  className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#0B1026]/75 border border-[#F5EFE6]/20 text-[#F5EFE6] hover:border-[#E6BD63] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % filtered.length)
                  }
                  aria-label="Next"
                  className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#0B1026]/75 border border-[#F5EFE6]/20 text-[#F5EFE6] hover:border-[#E6BD63] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#E6BD63]">
                  {activeItem.category} · {activeItem.location}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl leading-tight text-[#F5EFE6]">
                  {activeItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5EFE6]/72">
                  {activeItem.description}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Ashvas Events! I loved "${activeItem.title}" (${activeItem.category}) in your portfolio and would like to inquire about it.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#E6BD63] bg-[#E6BD63] px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1026] hover:bg-[#F5EFE6] hover:border-[#F5EFE6] transition-colors"
                >
                  Inquire About This Look
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[1200px] pt-3 border-t border-[#F5EFE6]/10">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1">
                {filtered.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`View ${thumb.title}`}
                    className={`relative h-12 w-18 shrink-0 overflow-hidden border transition-opacity cursor-pointer ${
                      idx === lightboxIdx
                        ? 'border-[#E6BD63] opacity-100'
                        : 'border-transparent opacity-40 hover:opacity-80'
                    }`}
                  >
                    <Image
                      src={thumb.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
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
