'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { buildWhatsAppUrl } from '@/data/ashvas';
import styles from './Hero.module.css';

interface HeroProps {
  ready: boolean;
  onReplayIntro: () => void;
}

// Real Ashvas setups shown inside the swinging uyyala arch
const SLIDES = [
  {
    src: '/images/client/cradle-crescent-home.jpg',
    alt: 'Crescent-moon hanging cradle with roses and fairy-lit curtains, styled by Ashvas Events',
    label: 'Cradle Ceremony',
    sub: 'Crescent-moon uyyala at home',
  },
  {
    src: '/images/client/grand-crescent-chandelier-stage.jpg',
    alt: 'Ivory and blush rose crescent stage with crystal chandeliers for a baby shower',
    label: 'Baby Shower',
    sub: 'Sreemantham stage',
  },
  {
    src: '/images/client/engagement-ivory-teak-stage.jpg',
    alt: 'Engagement stage with ivory drapery, fairy lights and carved teak seating',
    label: 'Engagement',
    sub: 'Stage & seating',
  },
  {
    src: '/images/client/name-reveal-pearl-shell.jpg',
    alt: 'Opening pearl-shell name reveal prop on a carved pedestal',
    label: 'Name Reveal',
    sub: 'Opening pearl-shell',
  },
] as const;

const SLIDE_MS = 4200;

// Fixed values so server and client render the same petals
const PETALS = [
  { left: 6, delay: 0, dur: 9.5, size: 12, drift: 40 },
  { left: 18, delay: 3.2, dur: 11, size: 9, drift: -30 },
  { left: 31, delay: 6.1, dur: 10, size: 11, drift: 26 },
  { left: 47, delay: 1.4, dur: 12, size: 8, drift: -36 },
  { left: 60, delay: 4.6, dur: 9, size: 13, drift: 30 },
  { left: 72, delay: 7.4, dur: 11.5, size: 10, drift: -24 },
  { left: 84, delay: 2.3, dur: 10.5, size: 12, drift: 34 },
  { left: 94, delay: 5.5, dur: 12.5, size: 9, drift: -28 },
] as const;

const SWING = 1.6; // idle swing, degrees each side

function JasmineStrand({ className }: { className: string }) {
  // Gold chain wrapped with malli buds, a marigold and a rose, like a decorated uyyala chain
  const buds = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg className={className} viewBox="0 0 16 100" aria-hidden="true">
      <line x1="8" y1="0" x2="8" y2="100" stroke="url(#heroGold)" strokeWidth="1.8" />
      {buds.map((i) => {
        const cx = i % 2 ? 11.2 : 4.8;
        const cy = 5 + i * 8.8;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="2.7"
            ry="3.8"
            fill="#FFFDF6"
            stroke="#C9A85A"
            strokeWidth="0.7"
            transform={`rotate(${i % 2 ? 26 : -26} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx="8" cy="31" r="3.8" fill="#F2A33A" stroke="#C97A12" strokeWidth="0.7" />
      <circle cx="8" cy="70" r="3.8" fill="#E89BA6" stroke="#C9707E" strokeWidth="0.7" />
    </svg>
  );
}

export function Hero({ ready, onReplayIntro }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRefs = useRef<(HTMLElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const swingRef = useRef<HTMLDivElement | null>(null);
  const idleRef = useRef<gsap.core.Tween | null>(null);
  const pushRef = useRef<gsap.core.Timeline | null>(null);

  const [slide, setSlide] = useState(0);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Pause every hero animation while the hero is off-screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // Slideshow inside the arch
  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [inView, reduced, slide]);

  // Idle cradle swing (GPU rotate only)
  useEffect(() => {
    const swing = swingRef.current;
    if (!swing || reduced) return;
    gsap.set(swing, { rotation: -SWING });
    idleRef.current = gsap.to(swing, {
      rotation: SWING,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      paused: true,
    });
    return () => {
      idleRef.current?.kill();
      pushRef.current?.kill();
    };
  }, [reduced]);

  useEffect(() => {
    if (pushRef.current?.isActive()) return;
    if (inView && ready) idleRef.current?.play();
    else idleRef.current?.pause();
  }, [inView, ready]);

  // A push: big swing that settles back into the idle rhythm
  const push = useCallback(() => {
    const swing = swingRef.current;
    if (!swing || reduced || pushRef.current?.isActive()) return;
    idleRef.current?.pause();
    pushRef.current = gsap
      .timeline({
        defaults: { ease: 'sine.inOut' },
        onComplete: () => {
          idleRef.current?.progress(0).play();
        },
      })
      .to(swing, { rotation: 6.5, duration: 0.7 })
      .to(swing, { rotation: -5, duration: 1.1 })
      .to(swing, { rotation: 3.4, duration: 1.0 })
      .to(swing, { rotation: -SWING, duration: 1.0 });
  }, [reduced]);

  // Entrance after the Pearl Thread intro lifts
  useEffect(() => {
    if (reduced) return;
    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    const copy = copyRefs.current.filter(Boolean) as HTMLElement[];
    const stage = stageRef.current;

    if (!ready) {
      gsap.set(lines, { yPercent: 112, opacity: 0 });
      gsap.set(copy, { y: 16, opacity: 0 });
      if (stage) gsap.set(stage, { y: -48, opacity: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to(lines, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 }, 0.05);
    if (stage) {
      tl.to(stage, { y: 0, opacity: 1, duration: 1.1, ease: 'back.out(1.4)' }, 0.15);
      tl.call(push, [], 0.7);
    }
    tl.to(copy, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 }, 0.35);

    return () => {
      tl.kill();
    };
  }, [ready, reduced, push]);

  const setCopyRef = (i: number) => (el: HTMLElement | null) => {
    copyRefs.current[i] = el;
  };

  const current = SLIDES[slide];
  const animating = inView && !reduced;

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`${styles.heroRoot} ${animating ? '' : styles.paused}`}
    >
      {/* Shared gold gradient for the hero SVGs */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="heroGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A6791A" />
            <stop offset="45%" stopColor="#EBD07C" />
            <stop offset="100%" stopColor="#B88A26" />
          </linearGradient>
        </defs>
      </svg>

      <div className={styles.heroGrid}>
        {/* Left: headline, plain line, Telugu line, actions */}
        <div className={styles.copy}>
          <p ref={setCopyRef(0)} className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            Cradle ceremonies &amp; event decor · Hyderabad
          </p>

          <h1 className={styles.headline}>
            <span className="line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[0] = el;
                }}
                className="line-inner"
              >
                Every swing,
              </span>
            </span>
            <span className={`line-mask ${styles.scriptMask}`}>
              <span
                ref={(el) => {
                  lineRefs.current[1] = el;
                }}
                className={`line-inner ${styles.scriptLine}`}
              >
                a blessing.
              </span>
            </span>
          </h1>

          <p ref={setCopyRef(1)} className={styles.lede}>
            <strong>Ashvas Events</strong> styles fresh-flower cradle ceremonies, Sreemantham
            baby showers, engagements and name reveals, from 8ft apartment living rooms to
            grand banquet halls.
          </p>

          <p ref={setCopyRef(2)} className={styles.telugu} lang="te">
            మీ చిన్నారి మొదటి ఊయల వేడుక, తాజా పూలతో అందంగా.
          </p>

          <p ref={setCopyRef(3)} className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Booking muhurtham dates · up to 8 events a day
          </p>

          <div ref={setCopyRef(4)} className={styles.actions}>
            <MagneticButton href="#planner" className={styles.primaryAction}>
              <span>Plan my event</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to know about decor for an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsAction}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"
                />
              </svg>
              WhatsApp us
            </a>
          </div>

          <div ref={setCopyRef(5)} className={styles.subLinks}>
            <a href="#work" className="minimal-link">
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
              See 15 real setups
            </a>
            <button type="button" onClick={onReplayIntro} className="minimal-link cursor-pointer">
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay intro
            </button>
          </div>
        </div>

        {/* Right: the swinging uyyala arch, our signature element */}
        <div ref={stageRef} className={styles.stage}>
          <div className={styles.petals} aria-hidden="true">
            {PETALS.map((p, i) => (
              <span
                key={i}
                className={styles.petal}
                style={
                  {
                    left: `${p.left}%`,
                    width: p.size,
                    height: p.size * 1.25,
                    animationDelay: `${p.delay}s`,
                    animationDuration: `${p.dur}s`,
                    '--drift': `${p.drift}px`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <svg className={styles.beam} viewBox="0 0 400 26" aria-hidden="true">
            <rect x="14" y="6" width="372" height="9" rx="4.5" fill="url(#heroGold)" />
            <circle cx="12" cy="10.5" r="8" fill="url(#heroGold)" />
            <circle cx="388" cy="10.5" r="8" fill="url(#heroGold)" />
            <circle cx="120" cy="20" r="4.5" fill="none" stroke="url(#heroGold)" strokeWidth="2" />
            <circle cx="280" cy="20" r="4.5" fill="none" stroke="url(#heroGold)" strokeWidth="2" />
          </svg>

          <div
            ref={swingRef}
            className={styles.swing}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') push();
            }}
            onClick={push}
          >
            <JasmineStrand className={`${styles.strand} ${styles.strandLeft}`} />
            <JasmineStrand className={`${styles.strand} ${styles.strandRight}`} />

            <div className={styles.arch}>
              <div className={styles.archInner}>
                {SLIDES.map((s, i) => (
                  <Image
                    key={s.src}
                    src={s.src}
                    alt={s.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 80vw, 440px"
                    className={`${styles.slide} ${i === slide ? styles.slideActive : ''}`}
                  />
                ))}
                <span className={styles.archGloss} aria-hidden="true" />
              </div>
            </div>

            <div className={styles.plaque} aria-live="polite">
              <span key={slide} className={styles.plaqueText}>
                <span className={styles.plaqueLabel}>{current.label}</span>
                <span className={styles.plaqueSub}>{current.sub}</span>
              </span>
            </div>
          </div>

          <div className={styles.progress} role="tablist" aria-label="Choose a setup">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === slide}
                aria-label={s.label}
                onClick={() => setSlide(i)}
                className={styles.progressItem}
              >
                <span
                  className={`${styles.progressFill} ${i === slide ? styles.progressOn : ''}`}
                  style={{ animationDuration: `${SLIDE_MS}ms` }}
                />
              </button>
            ))}
          </div>

          <p className={styles.stageNote}>Real Ashvas setups · tap the uyyala</p>
        </div>
      </div>
    </section>
  );
}
