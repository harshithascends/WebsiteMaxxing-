'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * ============================================================================
 * THE PEARL THREAD — AUTO-ANIMATED VIBRANT LOADING INTRO
 * Central settings object for quick customization of colors, copy, and timing.
 * ============================================================================
 */
export const PEARL_THREAD_CONFIG = {
  companyName: 'ASHVAS',
  tagline: 'Every detail, strung together.',
  skipLabel: 'Skip',
  sessionKey: 'ashvas_pearl_auto_intro_v2',

  colors: {
    midnightCenter: '#131C44',
    midnightBg: '#0B1026',
    midnightEdge: '#050814',
    pearlIvory: '#FFFBF3',
    champagneGold: '#E6BD63',
    goldCore: '#FFF1C2',
    roseLuster: 'rgba(255, 198, 214, 0.55)',
    aquaLuster: 'rgba(176, 232, 245, 0.45)',
  },

  timings: {
    autoStringDurationMs: 1450,  // Liquid gold thread sweeps & lights up every pearl automatically
    archFormDurationMs: 780,     // Illuminated pearls curve into an elegant luminous arch
    logoHoldDurationMs: 760,     // Minimal ASHVAS mark breathes inside the glowing arch
    expandRevealDurationMs: 720, // Arch expands seamlessly beyond screen edges into homepage
    // Total clean sequence: ~3.7 seconds, zero user effort required
  },

  pearls: {
    desktopCount: 21,
    mobileCount: 15,
  },
} as const;

type Phase = 'stringing' | 'forming' | 'holding' | 'expanding' | 'done';

interface Pearl {
  id: number;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  driftPhase: number;
  radius: number;
  lit: boolean;
  litLevel: number; // 0 -> 1 smooth glow illumination
  scale: number;
  bounceVel: number;
  startX: number;
  startY: number;
  archX: number;
  archY: number;
  ribbonT: number; // position along automatic calligraphic sweep
}

interface GlowPulse {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface SparkleMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

interface PearlThreadIntroProps {
  replayNonce: number;
  onRevealStart: () => void;
  onComplete: () => void;
}

/** Pre-renders dim (unlit) and vibrant illuminated pearl sprites for 60fps mobile performance. */
function createPearlSprite(radius: number, dpr: number, lit: boolean): HTMLCanvasElement {
  const pad = Math.ceil(radius * (lit ? 2.1 : 0.9));
  const size = Math.ceil((radius + pad) * 2);
  const off = document.createElement('canvas');
  off.width = Math.max(2, Math.ceil(size * dpr));
  off.height = Math.max(2, Math.ceil(size * dpr));
  const c = off.getContext('2d');
  if (!c) return off;

  c.scale(dpr, dpr);
  const cx = size / 2;
  const cy = size / 2;

  if (lit) {
    // Vibrant radiant champagne-and-pearl halo when lit
    const halo = c.createRadialGradient(cx, cy, radius * 0.4, cx, cy, radius * 2.8);
    halo.addColorStop(0, 'rgba(255, 241, 194, 0.72)');
    halo.addColorStop(0.38, 'rgba(230, 189, 99, 0.34)');
    halo.addColorStop(0.72, 'rgba(255, 198, 214, 0.12)');
    halo.addColorStop(1, 'rgba(11, 16, 38, 0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(cx, cy, radius * 2.8, 0, Math.PI * 2);
    c.fill();
  } else {
    // Soft ambient depth shadow for unlit drifting pearl
    const shadow = c.createRadialGradient(
      cx + radius * 0.2,
      cy + radius * 0.25,
      radius * 0.1,
      cx + radius * 0.2,
      cy + radius * 0.25,
      radius * 1.4
    );
    shadow.addColorStop(0, 'rgba(2, 4, 14, 0.5)');
    shadow.addColorStop(1, 'rgba(2, 4, 14, 0)');
    c.fillStyle = shadow;
    c.beginPath();
    c.arc(cx + radius * 0.2, cy + radius * 0.25, radius * 1.4, 0, Math.PI * 2);
    c.fill();
  }

  // Pearl body
  c.save();
  c.beginPath();
  c.arc(cx, cy, radius, 0, Math.PI * 2);
  c.clip();

  const body = c.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.34,
    radius * 0.08,
    cx,
    cy,
    radius
  );
  if (lit) {
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.28, '#FFFDF7');
    body.addColorStop(0.62, '#F7EBCE');
    body.addColorStop(0.88, '#D7B980');
    body.addColorStop(1, '#9E7B42');
  } else {
    body.addColorStop(0, 'rgba(245, 239, 230, 0.72)');
    body.addColorStop(0.55, 'rgba(196, 186, 174, 0.56)');
    body.addColorStop(1, 'rgba(90, 96, 126, 0.5)');
  }
  c.fillStyle = body;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  if (lit) {
    // Vibrant iridescent rose & aqua mother-of-pearl luster
    const rose = c.createRadialGradient(
      cx + radius * 0.32,
      cy - radius * 0.16,
      0,
      cx + radius * 0.24,
      cy - radius * 0.1,
      radius * 0.9
    );
    rose.addColorStop(0, PEARL_THREAD_CONFIG.colors.roseLuster);
    rose.addColorStop(1, 'rgba(255, 198, 214, 0)');
    c.fillStyle = rose;
    c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const aqua = c.createRadialGradient(
      cx - radius * 0.26,
      cy + radius * 0.36,
      0,
      cx - radius * 0.22,
      cy + radius * 0.3,
      radius * 0.8
    );
    aqua.addColorStop(0, PEARL_THREAD_CONFIG.colors.aquaLuster);
    aqua.addColorStop(1, 'rgba(176, 232, 245, 0)');
    c.fillStyle = aqua;
    c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }

  // Crisp studio specular highlight
  const spec = c.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.36,
    0,
    cx - radius * 0.34,
    cy - radius * 0.36,
    radius * (lit ? 0.42 : 0.28)
  );
  spec.addColorStop(0, lit ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.65)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = spec;
  c.beginPath();
  c.arc(cx - radius * 0.34, cy - radius * 0.36, radius * 0.42, 0, Math.PI * 2);
  c.fill();

  c.restore();
  return off;
}

/** Graceful calligraphic S-curve for automatic threading sweep (t in [0, 1]). */
function getRibbonPoint(t: number, width: number, height: number): { x: number; y: number } {
  const x = width * (0.14 + 0.72 * t);
  const y =
    height * 0.5 +
    Math.sin(t * Math.PI * 2 - 0.35) * (height * 0.18) -
    Math.sin(t * Math.PI) * (height * 0.05);
  return { x, y };
}

/** Symmetrical architectural arch coordinates for the final luminous formation. */
function getArchPoint(t: number, width: number, height: number): { x: number; y: number } {
  const archW = Math.min(width * 0.72, 420);
  const archH = Math.min(height * 0.58, 490);
  const cx = width * 0.5;
  const bottomY = height * 0.5 + archH * 0.46;
  const straightH = archH * 0.42;
  const rx = archW * 0.5;
  const ry = archH - straightH;
  const springY = bottomY - straightH;

  if (t <= 0.24) {
    const u = t / 0.24;
    return { x: cx - rx, y: bottomY - u * straightH };
  }
  if (t >= 0.76) {
    const u = (t - 0.76) / 0.24;
    return { x: cx + rx, y: springY + u * straightH };
  }
  const arcU = (t - 0.24) / 0.52;
  const angle = Math.PI + arcU * Math.PI;
  return {
    x: cx + Math.cos(angle) * rx,
    y: springY + Math.sin(angle) * ry,
  };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function PearlThreadIntro({
  replayNonce,
  onRevealStart,
  onComplete,
}: PearlThreadIntroProps) {
  const [visible, setVisible] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [expandingOut, setExpandingOut] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>('stringing');
  const rafRef = useRef<number>(0);
  const finishedRef = useRef(false);
  const logoShownRef = useRef(false);

  const finishIntro = useCallback(
    (skipped = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      phaseRef.current = 'done';

      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }

      try {
        window.sessionStorage.setItem(PEARL_THREAD_CONFIG.sessionKey, '1');
      } catch {
        // Ignore storage errors
      }

      if (skipped) onRevealStart();
      setVisible(false);
      onComplete();
    },
    [onComplete, onRevealStart]
  );

  useEffect(() => {
    finishedRef.current = false;
    logoShownRef.current = false;
    phaseRef.current = 'stringing';
    setShowLogo(false);
    setExpandingOut(false);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let alreadySeen = false;
    try {
      alreadySeen =
        replayNonce === 0 &&
        window.sessionStorage.getItem(PEARL_THREAD_CONFIG.sessionKey) === '1';
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      setVisible(false);
      onRevealStart();
      onComplete();
      return;
    }

    setVisible(true);
  }, [replayNonce, onComplete, onRevealStart]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      finishIntro(true);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = width < 768;
    const pearlCount = isMobile
      ? PEARL_THREAD_CONFIG.pearls.mobileCount
      : PEARL_THREAD_CONFIG.pearls.desktopCount;
    const baseRadius = isMobile ? 8.5 : 10.2;

    let dimSprite = createPearlSprite(baseRadius, dpr, false);
    let litSprite = createPearlSprite(baseRadius * 1.06, dpr, true);

    // Position loose pearls organically near the calligraphic ribbon path so each snaps cleanly & lights up
    const pearls: Pearl[] = Array.from({ length: pearlCount }, (_, i) => {
      const t = pearlCount > 1 ? i / (pearlCount - 1) : 0.5;
      const ribbon = getRibbonPoint(t, width, height);
      const scatterAngle = (i * 2.39996) % (Math.PI * 2);
      const scatterDist = (isMobile ? 28 : 48) + (i % 3) * 18;
      const bx = ribbon.x + Math.cos(scatterAngle) * scatterDist;
      const by = ribbon.y + Math.sin(scatterAngle) * scatterDist;
      const arch = getArchPoint(t, width, height);

      return {
        id: i,
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        driftPhase: Math.random() * Math.PI * 2,
        radius: baseRadius,
        lit: false,
        litLevel: 0,
        scale: 1,
        bounceVel: 0,
        startX: bx,
        startY: by,
        archX: arch.x,
        archY: arch.y,
        ribbonT: t,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dimSprite = createPearlSprite(baseRadius, dpr, false);
      litSprite = createPearlSprite(baseRadius * 1.06, dpr, true);

      pearls.forEach((p, idx) => {
        const t = pearlCount > 1 ? idx / (pearlCount - 1) : 0.5;
        const arch = getArchPoint(t, width, height);
        p.archX = arch.x;
        p.archY = arch.y;
      });
    };

    resize();
    window.addEventListener('resize', resize);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro(true);
    };
    window.addEventListener('keydown', onKey);

    const pulses: GlowPulse[] = [];
    const motes: SparkleMote[] = [];
    let phaseStart = performance.now();

    const drawGlowingThread = (pts: { x: number; y: number }[], alpha = 1) => {
      if (pts.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer warm radiant gold aura
      ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.champagneGold;
      ctx.globalAlpha = alpha * 0.42;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();

      // Luminous inner silk-gold filament
      ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.goldCore;
      ctx.globalAlpha = alpha * 0.96;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      if (phaseRef.current === 'done') return;

      // Midnight velvet backdrop
      ctx.clearRect(0, 0, width, height);
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        Math.min(width, height) * 0.04,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      bg.addColorStop(0, PEARL_THREAD_CONFIG.colors.midnightCenter);
      bg.addColorStop(0.56, PEARL_THREAD_CONFIG.colors.midnightBg);
      bg.addColorStop(1, PEARL_THREAD_CONFIG.colors.midnightEdge);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      let expandScale = 1;
      let expandAlpha = 1;
      const activeThreadPoints: { x: number; y: number }[] = [];

      if (phaseRef.current === 'stringing') {
        const elapsed = now - phaseStart;
        const progress = Math.min(
          1,
          elapsed / PEARL_THREAD_CONFIG.timings.autoStringDurationMs
        );
        const eased = easeInOutCubic(progress);

        // Build glowing sweeping thread path up to current eased tip
        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const st = (s / steps) * eased;
          activeThreadPoints.push(getRibbonPoint(st, width, height));
        }

        // Light up and glide each pearl onto the golden thread automatically as the sweep passes it
        for (const p of pearls) {
          if (!p.lit && eased >= p.ribbonT) {
            p.lit = true;
            p.bounceVel = 0.24;
            const target = getRibbonPoint(p.ribbonT, width, height);
            pulses.push({ x: target.x, y: target.y, radius: p.radius * 0.8, alpha: 0.95 });

            // Emit 4 delicate golden sparkle motes as the pearl lights up
            for (let m = 0; m < 4; m++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 0.6 + Math.random() * 1.4;
              motes.push({
                x: target.x,
                y: target.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.3,
                alpha: 0.9,
                size: 1.2 + Math.random() * 1.3,
              });
            }
          }

          if (p.lit) {
            const target = getRibbonPoint(p.ribbonT, width, height);
            p.x += (target.x - p.x) * 0.22;
            p.y += (target.y - p.y) * 0.22;
            p.litLevel = Math.min(1, p.litLevel + 0.14);
          } else {
            p.x = p.baseX + Math.sin(now * 0.001 + p.driftPhase) * 6;
            p.y = p.baseY + Math.cos(now * 0.0009 + p.driftPhase) * 6;
          }
        }

        if (progress >= 1) {
          phaseRef.current = 'forming';
          phaseStart = now;
          for (const p of pearls) {
            p.lit = true;
            p.litLevel = 1;
            p.startX = p.x;
            p.startY = p.y;
          }
        }
      } else if (phaseRef.current === 'forming') {
        const elapsed = now - phaseStart;
        const t = Math.min(1, elapsed / PEARL_THREAD_CONFIG.timings.archFormDurationMs);
        const eased = easeOutQuart(t);

        for (const p of pearls) {
          p.x = p.startX + (p.archX - p.startX) * eased;
          p.y = p.startY + (p.archY - p.startY) * eased;
          p.litLevel = 1;
        }

        if (t >= 0.4 && !logoShownRef.current) {
          logoShownRef.current = true;
          setShowLogo(true);
        }

        if (t >= 1) {
          phaseRef.current = 'holding';
          phaseStart = now;
        }
      } else if (phaseRef.current === 'holding') {
        const elapsed = now - phaseStart;
        const breathe = Math.sin(elapsed * 0.005) * 1.2;
        for (const p of pearls) {
          p.x = p.archX;
          p.y = p.archY + breathe;
        }
        if (elapsed >= PEARL_THREAD_CONFIG.timings.logoHoldDurationMs) {
          phaseRef.current = 'expanding';
          phaseStart = now;
          setExpandingOut(true);
          onRevealStart();
        }
      } else if (phaseRef.current === 'expanding') {
        const elapsed = now - phaseStart;
        const t = Math.min(
          1,
          elapsed / PEARL_THREAD_CONFIG.timings.expandRevealDurationMs
        );
        const eased = easeInOutCubic(t);
        expandScale = 1 + eased * 1.95;
        expandAlpha = 1 - eased;

        if (t >= 1) {
          finishIntro(false);
          return;
        }
      }

      // Spring settle physics on pearls
      for (const p of pearls) {
        if (Math.abs(p.bounceVel) > 0.001 || Math.abs(p.scale - 1) > 0.001) {
          p.scale += p.bounceVel;
          p.bounceVel += (1 - p.scale) * 0.2;
          p.bounceVel *= 0.74;
        } else {
          p.scale = 1;
        }
      }

      ctx.save();
      if (expandScale !== 1) {
        ctx.translate(width * 0.5, height * 0.5);
        ctx.scale(expandScale, expandScale);
        ctx.translate(-width * 0.5, -height * 0.5);
        ctx.globalAlpha = expandAlpha;
      }

      // Draw luminous gold silk strand
      if (phaseRef.current === 'stringing') {
        drawGlowingThread(activeThreadPoints, 1);

        // Luminous leading spark tip
        if (activeThreadPoints.length > 0) {
          const tip = activeThreadPoints[activeThreadPoints.length - 1];
          const tipGlow = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 24);
          tipGlow.addColorStop(0, 'rgba(255, 251, 234, 0.95)');
          tipGlow.addColorStop(0.4, 'rgba(230, 189, 99, 0.5)');
          tipGlow.addColorStop(1, 'rgba(230, 189, 99, 0)');
          ctx.fillStyle = tipGlow;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 24, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        drawGlowingThread(pearls, 1);
      }

      // Draw pearls (dim -> vibrantly lit)
      for (const p of pearls) {
        if (p.litLevel < 0.98) {
          const ds = (dimSprite.width / dpr) * p.scale;
          ctx.save();
          ctx.globalAlpha = (1 - p.litLevel) * expandAlpha;
          ctx.drawImage(dimSprite, p.x - ds / 2, p.y - ds / 2, ds, ds);
          ctx.restore();
        }
        if (p.litLevel > 0.02) {
          const ls = (litSprite.width / dpr) * p.scale;
          ctx.save();
          ctx.globalAlpha = p.litLevel * expandAlpha;
          ctx.drawImage(litSprite, p.x - ls / 2, p.y - ls / 2, ls, ls);
          ctx.restore();
        }
      }

      // Expanding golden ring pulses on pearl illumination
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pl = pulses[i];
        pl.radius += 1.45;
        pl.alpha *= 0.9;
        if (pl.alpha < 0.02) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = pl.alpha * expandAlpha;
        ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.goldCore;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, pl.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Delicate golden sparkle motes
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha *= 0.94;
        if (m.alpha < 0.02) {
          motes.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = m.alpha * expandAlpha;
        ctx.fillStyle = PEARL_THREAD_CONFIG.colors.goldCore;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      rafRef.current = window.requestAnimationFrame(render);
    };

    rafRef.current = window.requestAnimationFrame(render);

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, finishIntro, onRevealStart]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Ashvas Events opening animation"
      className={`fixed inset-0 z-[100] overflow-hidden select-none transition-opacity duration-700 ease-out ${
        expandingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: PEARL_THREAD_CONFIG.colors.midnightBg }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Minimal Skip Button */}
      <button
        type="button"
        onClick={() => finishIntro(true)}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 text-[11px] tracking-[0.2em] uppercase text-[#F5EFE6]/65 hover:text-[#E6BD63] transition-colors cursor-pointer"
      >
        {PEARL_THREAD_CONFIG.skipLabel}
      </button>

      {/* Ultra-Minimal Centered Brand Reveal Inside the Illuminated Pearl Arch (No Telugu, No Clutter) */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center transition-all duration-700 ease-out ${
          showLogo
            ? expandingOut
              ? 'opacity-0 scale-110'
              : 'opacity-100 scale-100'
            : 'opacity-0 scale-95'
        }`}
      >
        {/* Ultra-Minimal Single-Stroke Pearl-in-Arch Mark */}
        <svg
          width="30"
          height="36"
          viewBox="0 0 30 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-4"
        >
          <path
            d="M3 34V15C3 8.37258 8.37258 3 15 3C21.6274 3 27 8.37258 27 15V34"
            stroke="#E6BD63"
            strokeWidth="1.2"
          />
          <circle cx="15" cy="17" r="3" fill="#FFFBF3" />
        </svg>

        <span className="font-editorial text-[clamp(36px,6vw,58px)] leading-none tracking-[0.14em] uppercase text-[#FFFBF3]">
          {PEARL_THREAD_CONFIG.companyName}
        </span>

        <p className="mt-3.5 font-editorial text-lg sm:text-xl italic text-[#F5EFE6]/80">
          {PEARL_THREAD_CONFIG.tagline}
        </p>
      </div>
    </div>
  );
}
