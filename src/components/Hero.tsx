'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  onReplayIntro: () => void;
}

export function Hero({ ready, onReplayIntro }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const quoteWrapRef = useRef<HTMLDivElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const stageFrameRef = useRef<HTMLDivElement | null>(null);
  const stageImgRef = useRef<HTMLImageElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Clean masked line-by-line + wide stage scale-in GSAP entrance after Pearl Thread opens
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!ready) {
      gsap.set(lines, { yPercent: 112, opacity: 0 });
      if (bottomRef.current) gsap.set(bottomRef.current, { y: 14, opacity: 0 });
      if (stageFrameRef.current) {
        gsap.set(stageFrameRef.current, { opacity: 0, y: 18 });
      }
      if (stageImgRef.current) {
        gsap.set(stageImgRef.current, { scale: 1.12 });
      }
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to(
      lines,
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.08,
      },
      0.05
    );

    if (stageFrameRef.current) {
      tl.to(
        stageFrameRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
        },
        0.12
      );
    }

    if (stageImgRef.current) {
      tl.to(
        stageImgRef.current,
        {
          scale: 1.04,
          duration: 1.2,
          ease: 'power3.out',
        },
        0.12
      );
    }

    if (bottomRef.current) {
      tl.to(bottomRef.current, { y: 0, opacity: 1, duration: 0.7 }, 0.34);
    }

    return () => {
      tl.kill();
    };
  }, [ready]);

  // Subtle GPU-only cursor response & ScrollTrigger parallax on the big decoration showcase
  useEffect(() => {
    const section = sectionRef.current;
    const mediaWrap = mediaWrapRef.current;
    const stageImg = stageImgRef.current;
    if (!section || !mediaWrap || !stageImg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaWrap, {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.75,
        },
      });
    }, section);

    const imgX = gsap.quickTo(stageImg, 'x', { duration: 0.7, ease: 'power3.out' });
    const imgY = gsap.quickTo(stageImg, 'y', { duration: 0.7, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      imgX(nx * -16);
      imgY(ny * -10);
    };
    const onLeave = () => {
      imgX(0);
      imgY(0);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className={styles.heroRoot}>
      <div className={styles.heroGrid}>
        {/* Left: Minimal Monumental Slogan in White & Gold */}
        <div ref={quoteWrapRef} className={styles.quoteWrap}>
          <h1 className={styles.quoteDisplay}>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[0] = el;
                }}
                className="line-inner"
              >
                Every
              </span>
            </span>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[1] = el;
                }}
                className={`line-inner ${styles.capsLine}`}
              >
                CELEBRATION,
              </span>
            </span>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[2] = el;
                }}
                className="line-inner"
              >
                <span className={styles.dashMark}>—</span>Strung
              </span>
            </span>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[3] = el;
                }}
                className="line-inner"
              >
                Together<span className={styles.accentDot}>.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Right: Big, Wide, Uncropped Grand Floral Crescent & Chandelier Stage */}
        <div ref={mediaWrapRef} className={styles.mediaWrap}>
          <div ref={stageFrameRef} className={styles.stageFrame}>
            <div className={styles.stageInner}>
              <Image
                ref={stageImgRef}
                src="/images/client/grand-crescent-chandelier-stage.jpg"
                alt="Grand Floral Crescent and Chandelier Stage styled by Ashvas Events in Hyderabad"
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 56vw"
                className={styles.stageImage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Single-Line Bottom Bar */}
      <div ref={bottomRef} className={styles.heroBottom}>
        <MagneticButton href="#planner" className={styles.primaryAction}>
          <span>Plan My Event</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </MagneticButton>

        <button
          type="button"
          onClick={onReplayIntro}
          className="minimal-link text-[12px] tracking-[0.06em] uppercase text-[#766D60] hover:text-[#96701D] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Replay Intro
        </button>
      </div>
    </section>
  );
}
