'use client';

/**
 * Subtle tactile print-paper grain overlay only.
 * Native OS cursor is intentionally preserved everywhere.
 */
export function GrainAndCursor() {
  return (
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
  );
}
