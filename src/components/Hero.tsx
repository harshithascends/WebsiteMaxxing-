'use client';

import { useEffect, useRef } from 'react';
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
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Clean masked line-by-line GSAP entrance triggered smoothly after Pearl Thread opens
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];

    if (!ready) {
      gsap.set(lines, { yPercent: 112, opacity: 0 });
      if (bottomRef.current) gsap.set(bottomRef.current, { y: 16, opacity: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to(
      lines,
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.09,
      },
      0.06
    );

    if (bottomRef.current) {
      tl.to(bottomRef.current, { y: 0, opacity: 1, duration: 0.75 }, 0.36);
    }

    return () => {
      tl.kill();
    };
  }, [ready]);

  // Subtle GPU-only cursor float & ScrollTrigger parallax on the typographic centerpiece
  useEffect(() => {
    const section = sectionRef.current;
    const quoteWrap = quoteWrapRef.current;
    if (!section || !quoteWrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(quoteWrap, {
        y: -52,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, section);

    const qx = gsap.quickTo(quoteWrap, 'x', { duration: 0.75, ease: 'power3.out' });
    const onMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      qx(nx * -12);
    };
    const onLeave = () => qx(0);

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
      {/* Pure Minimal Typographic Centerpiece — ONLY the Quote */}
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

      {/* Quiet Single-Line Bottom Strip */}
      <div ref={bottomRef} className={styles.heroBottom}>
        <MagneticButton href="#planner" className={styles.primaryAction}>
          <span>Plan My Event</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </MagneticButton>

        <button
          type="button"
          onClick={onReplayIntro}
          className="minimal-link text-[12px] tracking-[0.06em] uppercase text-[#6C6D74] hover:text-[#0E0F14] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Replay Intro
        </button>
      </div>
    </section>
  );
}
