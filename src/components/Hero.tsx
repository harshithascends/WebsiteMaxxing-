'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';
import { FirecrackerCanvas, type FirecrackerCanvasHandle } from './FirecrackerCanvas';
import { MagneticButton } from './MagneticButton';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  onReplayIntro: () => void;
}

export function Hero({ ready, onReplayIntro }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const skyRef = useRef<FirecrackerCanvasHandle | null>(null);
  const archWrapperRef = useRef<HTMLDivElement | null>(null);
  const archMaskRef = useRef<HTMLDivElement | null>(null);
  const archImageRef = useRef<HTMLImageElement | null>(null);
  const brassOutlineRef = useRef<HTMLDivElement | null>(null);
  const insetRef = useRef<HTMLElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manifestoRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);

  // Entrance choreography — fires cleanly right as IntroCurtain lifts
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!ready) {
      gsap.set(lines, { yPercent: 115, opacity: 0 });
      if (eyebrowRef.current) gsap.set(eyebrowRef.current, { y: 14, opacity: 0 });
      if (manifestoRef.current) gsap.set(manifestoRef.current, { y: 20, opacity: 0 });
      if (archMaskRef.current) {
        gsap.set(archMaskRef.current, {
          clipPath: 'inset(18% 0% 0% 0% round 340px 340px 4px 4px)',
          opacity: 0.4,
        });
      }
      if (archImageRef.current) gsap.set(archImageRef.current, { scale: 1.16 });
      if (insetRef.current) gsap.set(insetRef.current, { y: 28, opacity: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    if (eyebrowRef.current) {
      tl.to(eyebrowRef.current, { y: 0, opacity: 1, duration: 0.75 }, 0.08);
    }

    tl.to(
      lines,
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        stagger: 0.11,
      },
      0.16
    );

    if (archMaskRef.current) {
      tl.to(
        archMaskRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0% round 340px 340px 4px 4px)',
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
        },
        0.18
      );
    }

    if (archImageRef.current) {
      tl.to(
        archImageRef.current,
        {
          scale: 1.05,
          duration: 1.35,
          ease: 'power3.out',
        },
        0.18
      );
    }

    if (insetRef.current) {
      tl.to(
        insetRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
        },
        0.46
      );
    }

    if (manifestoRef.current) {
      tl.to(
        manifestoRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
        },
        0.42
      );
    }

    return () => {
      tl.kill();
    };
  }, [ready]);

  // Cursor-reactive 2D depth parallax + GSAP ScrollTrigger scrub parallax (GPU transform only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Multi-depth scroll parallax
      if (archWrapperRef.current) {
        gsap.to(archWrapperRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (insetRef.current) {
        gsap.to(insetRef.current, {
          y: -92,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, section);

    // Smooth 60fps pointer parallax using gsap.quickTo
    const archX = archMaskRef.current
      ? gsap.quickTo(archMaskRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
      : null;
    const archY = archMaskRef.current
      ? gsap.quickTo(archMaskRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
      : null;

    const outlineX = brassOutlineRef.current
      ? gsap.quickTo(brassOutlineRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
      : null;
    const outlineY = brassOutlineRef.current
      ? gsap.quickTo(brassOutlineRef.current, 'y', { duration: 0.85, ease: 'power3.out' })
      : null;

    const insetX = insetRef.current
      ? gsap.quickTo(insetRef.current, 'x', { duration: 0.65, ease: 'power3.out' })
      : null;

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      archX?.(nx * 14);
      archY?.(ny * 10);
      outlineX?.(nx * -22);
      outlineY?.(ny * -14);
      insetX?.(nx * -18);
    };

    const onPointerLeave = () => {
      archX?.(0);
      archY?.(0);
      outlineX?.(0);
      outlineY?.(0);
      insetX?.(0);
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, []);

  const handleSkyClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;
    skyRef.current?.burstAt(e.clientX, e.clientY);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onClick={handleSkyClick}
      className={styles.heroRoot}
    >
      {/* Persistent Subtle 2D Firecracker Sky Behind the Editorial Spread */}
      <div className={styles.skyLayer}>
        <FirecrackerCanvas ref={skyRef} mode="hero" active={ready} />
      </div>

      {/* Main Asymmetric 12-Column Print-Editorial Spread */}
      <div className={styles.stageGrid}>
        {/* Top-Left: Monumental Split-Line Editorial Headline (Overlaps Arch Edge) */}
        <div className={styles.titleBlock}>
          <div ref={eyebrowRef} className={styles.eyebrow}>
            <span className="font-telugu text-[18px] leading-none text-[#B57C1F]">
              అశ్వస్
            </span>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <span className="font-editorial-mono text-[10.5px] tracking-[0.22em] uppercase text-[#6E655D]">
              No. 01 — Fresh Floral &amp; Cradle Studio
            </span>
          </div>

          <h1 className={styles.headline}>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[0] = el;
                }}
                className="line-inner"
              >
                Moments
              </span>
            </span>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[1] = el;
                }}
                className={`line-inner ${styles.headlineIndent}`}
              >
                Made
              </span>
            </span>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[2] = el;
                }}
                className={`line-inner ${styles.headlineOverlap}`}
              >
                Extraordinary<span className="text-[#B57C1F]">.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Right Off-Grid Centerpiece: Arch-Clipped Real Stage + Floating Silver Cradle Inset */}
        <div className={styles.visualColumn}>
          <div ref={archWrapperRef} className={styles.archWrapper}>
            {/* Offset 1px Brass Arch Frame (Counter-Parallax) */}
            <div
              ref={brassOutlineRef}
              aria-hidden="true"
              className={styles.brassArchOutline}
            />

            {/* Primary Arch-Clipped Stage Photograph */}
            <div ref={archMaskRef} className={styles.archMask}>
              <Image
                ref={archImageRef}
                src="/images/client/grand-crescent-chandelier-stage.jpg"
                alt="Fresh blush and ivory rose crescent floral stage with crystal chandeliers styled by Ashvas Events in Hyderabad"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className={styles.archImage}
              />
            </div>

            {/* Off-Grid Editorial Figure Overlapping Lower-Left Edge */}
            <figure ref={insetRef} className={styles.insetFigure}>
              <div className={styles.insetMedia}>
                <Image
                  src="/images/client/silver-cradle-peacock-stage.jpg"
                  alt="Handcrafted silver swing cradle styled beneath fresh floral arch by Ashvas Events"
                  fill
                  priority
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <figcaption className={styles.insetCaption}>
                <span>Fig. 02</span>
                <span>Silver Jhula</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom-Left: Calm Editorial Statement & Magnetic Action (Generous Negative Space Above) */}
        <div ref={manifestoRef} className={styles.manifestoBlock}>
          <p className={styles.manifestoCopy}>
            Fresh dawn florals, handcrafted silver cradles, and opening-lotus name
            reveals—proportioned for 8ft Hyderabad living rooms and grand banquet
            halls.
          </p>

          <div className={styles.ctaRow}>
            <MagneticButton
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to plan an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryCta}
            >
              <span>Plan Your Ceremony</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>

            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="border-b border-[rgba(20,16,12,0.3)] pb-0.5 font-editorial-mono text-[11.5px] tracking-[0.14em] uppercase text-[#14100C] hover:border-[#B57C1F] hover:text-[#B57C1F] transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Far-Right Subtle Vertical Edge Hint */}
      <div aria-hidden="true" className={styles.verticalHint}>
        <span>Tap the sky for sparks</span>
        <span className="text-[#B57C1F]">✦</span>
      </div>

      {/* Quiet 1px Hairline Hero Colophon Rail */}
      <div className={styles.heroFooterRail}>
        <div className={styles.heroFooterInner}>
          <span>Barasala · Sreemantham · Engagements · Name Reveals</span>
          <div className="flex items-center gap-6">
            <span>Max 8 Setups / Day</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReplayIntro();
              }}
              className="inline-flex items-center gap-1.5 text-[#14100C] hover:text-[#B57C1F] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay Intro
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
