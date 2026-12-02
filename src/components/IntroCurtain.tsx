'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FirecrackerCanvas, type FirecrackerCanvasHandle } from './FirecrackerCanvas';

interface IntroCurtainProps {
  playKey: number;
  onRevealStart: () => void;
  onComplete: () => void;
}

export function IntroCurtain({
  playKey,
  onRevealStart,
  onComplete,
}: IntroCurtainProps) {
  const [mounted, setMounted] = useState(true);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const lockupRef = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<FirecrackerCanvasHandle | null>(null);
  const dismissedRef = useRef(false);

  const liftCurtain = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    onRevealStart();

    const curtainEl = curtainRef.current;
    if (!curtainEl) {
      setMounted(false);
      onComplete();
      return;
    }

    gsap.killTweensOf([curtainEl, lockupRef.current, subRef.current, progressRef.current]);
    gsap.to(curtainEl, {
      yPercent: -100,
      duration: 0.95,
      ease: 'power4.inOut',
      onComplete: () => {
        setMounted(false);
        onComplete();
      },
    });
  }, [onComplete, onRevealStart]);

  useEffect(() => {
    dismissedRef.current = false;
    setMounted(true);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      dismissedRef.current = true;
      setMounted(false);
      onRevealStart();
      onComplete();
      return;
    }

    // Reset position cleanly when replayed
    const ctx = gsap.context(() => {
      if (curtainRef.current) {
        gsap.set(curtainRef.current, { yPercent: 0 });
      }
      if (lockupRef.current) {
        gsap.fromTo(
          lockupRef.current,
          {
            clipPath: 'inset(-15% 100% -15% 0%)',
            opacity: 0.9,
          },
          {
            clipPath: 'inset(-15% 0% -15% 0%)',
            opacity: 1,
            duration: 1.15,
            delay: 0.2,
            ease: 'power3.out',
          }
        );
      }
      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, delay: 0.75, ease: 'power3.out' }
        );
      }
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 2.35, ease: 'power1.inOut' }
        );
      }
    });

    const autoTimer = window.setTimeout(() => {
      liftCurtain();
    }, 2450);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        liftCurtain();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener('keydown', onKey);
      ctx.revert();
    };
  }, [playKey, liftCurtain, onComplete, onRevealStart]);

  if (!mounted) return null;

  return (
    <div
      ref={curtainRef}
      role="dialog"
      aria-label="Ashvas Events opening curtain"
      onClick={(e) => {
        canvasRef.current?.burstAt(e.clientX, e.clientY);
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#110D0A] text-[#F5F0E6] select-none"
      style={{ willChange: 'transform' }}
    >
      {/* Live 2D Firecrackers Bursting Behind the Wordmark */}
      <div className="absolute inset-0">
        <FirecrackerCanvas ref={canvasRef} mode="curtain" active={mounted} />
      </div>

      {/* Subtle Warm Radial Vignette So Logo Stays Crisp (No CSS filter on clipped logo!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(17,13,10,0.48) 0%, rgba(17,13,10,0.12) 48%, rgba(17,13,10,0.62) 100%)',
        }}
      />

      {/* Skip Trigger */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          liftCurtain();
        }}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 font-editorial-mono text-[11px] tracking-[0.22em] uppercase text-[#EAB95A]/85 hover:text-[#F5F0E6] transition-colors border-b border-[#EAB95A]/40 pb-1 cursor-pointer"
      >
        Skip Intro ↗
      </button>

      {/* Center Clipped Wordmark Lockup */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center pointer-events-none">
        <div
          ref={lockupRef}
          className="flex flex-col items-center gap-4"
          style={{ willChange: 'clip-path' }}
        >
          {/* Minimalist Gold Hexagonal Crest */}
          <svg
            width="54"
            height="60"
            viewBox="0 0 44 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M22 2.5L40.5 13.2V34.8L22 45.5L3.5 34.8V13.2L22 2.5Z"
              stroke="#EAB95A"
              strokeWidth="1.4"
            />
            <path
              d="M22 7.2L36.5 15.6V32.4L22 40.8L7.5 32.4V15.6L22 7.2Z"
              stroke="#EAB95A"
              strokeOpacity="0.38"
              strokeWidth="0.9"
            />
            <path
              d="M22 13.5C24 17.6 24 21.8 22 25.8C20 21.8 20 17.6 22 13.5Z"
              fill="#EAB95A"
            />
            <path
              d="M22 25.2C25 22.2 28.8 20.6 32 21.2C30 24.4 26.6 26.4 22 25.2Z"
              fill="#EAB95A"
              fillOpacity="0.82"
            />
            <path
              d="M22 25.2C19 22.2 15.2 20.6 12 21.2C14 24.4 17.4 26.4 22 25.2Z"
              fill="#EAB95A"
              fillOpacity="0.82"
            />
          </svg>

          <span className="font-telugu text-xl sm:text-2xl tracking-[0.06em] text-[#EAB95A]">
            అశ్వస్
          </span>

          <span className="font-editorial text-[clamp(44px,8vw,86px)] leading-none tracking-[0.14em] uppercase text-[#F5F0E6]">
            Ashvas
          </span>
        </div>

        <p
          ref={subRef}
          className="mt-5 font-editorial-mono text-[10.5px] sm:text-[11.5px] tracking-[0.26em] uppercase text-[#F5F0E6]/65"
        >
          Fresh Florals · Silver Cradles · Hyderabad
        </p>
      </div>

      {/* Bottom 2px Burnished Gold Sweep Line */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F5F0E6]/10">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-[#EAB95A]"
          style={{ transform: 'scaleX(0)', willChange: 'transform' }}
        />
      </div>
    </div>
  );
}
