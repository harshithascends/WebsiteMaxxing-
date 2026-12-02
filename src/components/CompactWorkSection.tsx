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
  type PortfolioItem,
} from '@/data/ashvas';

gsap.registerPlugin(ScrollTrigger);

const SHORT_LABELS: Record<PortfolioCategory, string> = {
  All: 'All',
  'Cradle Ceremonies': 'Cradles',
  'Baby Showers': 'Showers',
  Engagements: 'Engagements',
  'Traditional & Reveals': 'Reveals',
};

function InteractiveWorkCard({
  item,
  onOpen,
}: {
  item: PortfolioItem;
  onOpen: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);

  const tiltXRef = useRef<gsap.QuickToFunc | null>(null);
  const tiltYRef = useRef<gsap.QuickToFunc | null>(null);
  const liftYRef = useRef<gsap.QuickToFunc | null>(null);
  const panXRef = useRef<gsap.QuickToFunc | null>(null);
  const panYRef = useRef<gsap.QuickToFunc | null>(null);
  const imgScaleRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!cardRef.current || !imgWrapRef.current) return;

    gsap.set(cardRef.current, { transformPerspective: 900, transformStyle: 'preserve-3d' });

    tiltXRef.current = gsap.quickTo(cardRef.current, 'rotationX', {
      duration: 0.45,
      ease: 'power3.out',
    });
    tiltYRef.current = gsap.quickTo(cardRef.current, 'rotationY', {
      duration: 0.45,
      ease: 'power3.out',
    });
    liftYRef.current = gsap.quickTo(cardRef.current, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });
    panXRef.current = gsap.quickTo(imgWrapRef.current, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    panYRef.current = gsap.quickTo(imgWrapRef.current, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });
    imgScaleRef.current = gsap.quickTo(imgWrapRef.current, 'scale', {
      duration: 0.55,
      ease: 'power3.out',
    });
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const nx = px - 0.5; // -0.5..0.5
    const ny = py - 0.5;

    // Lively 3D card tilt + smooth counter-panning decoration image inside the frame
    tiltXRef.current?.(-ny * 11);
    tiltYRef.current?.(nx * 11);
    liftYRef.current?.(-7);
    panXRef.current?.(-nx * 24);
    panYRef.current?.(-ny * 18);
    imgScaleRef.current?.(1.11);

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle 220px at ${Math.round(
        px * 100
      )}% ${Math.round(
        py * 100
      )}%, rgba(255, 244, 212, 0.34), rgba(197, 155, 56, 0.14) 45%, transparent 72%)`;
    }
  };

  const handlePointerLeave = () => {
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
    liftYRef.current?.(0);
    panXRef.current?.(0);
    panYRef.current?.(0);
    imgScaleRef.current?.(1);

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <figure className="work-card-reveal group flex flex-col gap-3">
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[rgba(197,155,56,0.28)] bg-white p-1.5 text-left shadow-[0_6px_22px_rgba(150,112,29,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#C59B38] hover:shadow-[0_22px_48px_rgba(197,155,56,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B38]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#FAF7F0]">
          {/* Gliding Decoration Photo Layer */}
          <div
            ref={imgWrapRef}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={item.image}
              alt={`${item.title} by Ashvas Events`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover ${
                item.aspect === 'portrait'
                  ? 'object-[50%_38%]'
                  : item.id === 'grand-crescent-chandelier'
                    ? 'object-[48%_58%] scale-[1.04]'
                    : 'object-center'
              }`}
            />
          </div>

          {/* Cursor-Following Warm Gold Specular Light Sheen */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          />

          {/* Subtle Corner Inspect Tag on Hover */}
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-[3px] bg-white/95 border border-[#C59B38]/40 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#96701D] opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            View <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </button>

      <figcaption
        ref={captionRef}
        className="flex items-baseline justify-between gap-3 px-0.5 transition-transform duration-300 group-hover:translate-x-1"
      >
        <span className="font-editorial text-[21px] leading-snug text-[#171410] tracking-[-0.015em] group-hover:text-[#96701D] transition-colors">
          {item.title}
        </span>
        <span className="shrink-0 text-[10.5px] uppercase tracking-[0.12em] text-[#C59B38]">
          {SHORT_LABELS[item.category]}
        </span>
      </figcaption>
    </figure>
  );
}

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

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-card-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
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
      className="border-t border-[rgba(197,155,56,0.22)] bg-[#FAF7F0] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        {/* Compact White & Gold Header + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-8 border-b border-[rgba(197,155,56,0.24)]">
          <h2 className="font-editorial text-[clamp(34px,4.5vw,54px)] leading-[0.98] tracking-[-0.03em] text-[#171410]">
            Selected <span className="italic text-[#C59B38]">Work</span>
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
                      ? 'text-[#96701D] font-medium border-b border-[#C59B38]'
                      : 'text-[#766D60] hover:text-[#171410]'
                  }`}
                >
                  {SHORT_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lively Interactive 3-Column Decoration Showcase */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
          {visibleItems.map((item, idx) => (
            <InteractiveWorkCard
              key={item.id}
              item={item}
              onOpen={() => setLightboxIdx(idx)}
            />
          ))}
        </div>

        {filtered.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="minimal-link text-[12px] font-medium uppercase tracking-[0.14em] text-[#96701D] cursor-pointer"
            >
              {expanded ? 'Show Less' : `View All ${filtered.length} Setups`}
            </button>
          </div>
        )}
      </div>

      {/* Crisp Fullscreen Lightbox */}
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
        className="m-0 h-svh max-h-none w-screen max-w-none bg-[#12100D]/96 p-0 text-white"
      >
        {activeItem && lightboxIdx !== null && (
          <div className="flex h-full flex-col justify-between p-5 sm:p-8">
            <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
              <span className="text-xs tracking-[0.16em] uppercase text-[#E2C16B]">
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(filtered.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:border-[#E2C16B] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto my-4 grid w-full max-w-[1200px] flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="relative lg:col-span-8 flex h-full max-h-[60svh] items-center justify-center bg-black/35">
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
                  className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-black/70 border border-white/20 text-white hover:border-[#E2C16B] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % filtered.length)
                  }
                  aria-label="Next"
                  className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-black/70 border border-white/20 text-white hover:border-[#E2C16B] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#E2C16B]">
                  {activeItem.category} · {activeItem.location}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl leading-tight text-white">
                  {activeItem.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {activeItem.description}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Ashvas Events! I loved "${activeItem.title}" (${activeItem.category}) in your portfolio and would like to inquire about it.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C59B38] px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#E2C16B] hover:text-[#171410] transition-colors"
                >
                  Inquire About This Look
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[1200px] pt-3 border-t border-white/10">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1">
                {filtered.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`View ${thumb.title}`}
                    className={`relative h-12 w-18 shrink-0 overflow-hidden border transition-opacity cursor-pointer ${
                      idx === lightboxIdx
                        ? 'border-[#E2C16B] opacity-100'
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
