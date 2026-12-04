'use client';

/**
 * Subtle tactile print-paper grain overlay only.
 * Native OS cursor is intentionally preserved everywhere.
 * Grain is a small tiled background (rasterised once), not a live full-screen SVG filter.
 */
export function GrainAndCursor() {
  return <div aria-hidden="true" className="grain-overlay" />;
}
