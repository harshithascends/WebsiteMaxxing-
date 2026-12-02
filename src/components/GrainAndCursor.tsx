'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function GrainAndCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'link' | 'view'>('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="VIEW"]')) {
        setCursorMode('view');
      } else if (target?.closest('a, button, input')) {
        setCursorMode('link');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const onEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <>
      {/* Subtle Tactile Print-Paper SVG Grain Overlay */}
      <svg aria-hidden="true" className="grain-overlay h-full w-full">
        <filter id="ashvas-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#ashvas-paper-grain)" />
      </svg>

      {/* Morphing Custom Cursor (Desktop Fine-Pointer Only) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B58E43] transition-opacity duration-200 ${
          enabled && cursorMode === 'default' ? 'h-2 w-2 opacity-90' : 'h-0 w-0 opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[94] -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          !enabled
            ? 'opacity-0'
            : cursorMode === 'view'
              ? 'h-14 w-14 bg-[#0B1026] border border-[#E6BD63] text-[#F5EFE6] opacity-95'
              : cursorMode === 'link'
                ? 'h-10 w-10 bg-transparent border border-[#B58E43] opacity-90'
                : 'h-6 w-6 bg-transparent border border-[#0E0F14]/25 opacity-60'
        }`}
      >
        {cursorMode === 'view' && (
          <span className="text-[9.5px] font-medium tracking-[0.18em] uppercase">
            View
          </span>
        )}
      </div>
    </>
  );
}
