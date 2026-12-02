'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AshvasLogo } from './AshvasLogo';

/**
 * ============================================================================
 * THE PEARL THREAD — CHANDELIER GOLD & PEARL WHITE INTRO
 * Central settings object for quick customization of colors, copy, and timing.
 * ============================================================================
 */
export const PEARL_THREAD_CONFIG = {
  skipLabel: 'Skip',
  sessionKey: 'ashvas_pearl_gold_intro_v3',

  colors: {
    // Sunlit bridal white warming into champagne chandelier gold (zero dark blue!)
    bgCenter: '#FFFDF9',
    bgMid: '#F8F0DF',
    bgEdge: '#E8D5AC',
    threadDeep: '#8F6516',
    threadGold: '#C59B38',
    threadHighlight: '#F6E19E',
    warmShadow: 'rgba(116, 82, 22, 0.24)',
    sparkleGold: '#C59B38',
  },

  timings: {
    autoStringDurationMs: 1450,  // Fine metallic gold filament sweeps & lights up every pearl
    archFormDurationMs: 780,     // Pearl & gold strand curves into a chandelier arch
    logoHoldDurationMs: 820,     // Chandelier-Gold ASHVAS EVENTS logo breathes inside
    expandRevealDurationMs: 700, // Arch opens seamlessly into the White & Gold homepage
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
  isGoldBead: boolean;
  lit: boolean;
  litLevel: number;
  scale: number;
  bounceVel: number;
  startX: number;
  startY: number;
  archX: number;
  archY: number;
  ribbonT: number;
}

interface GlowPulse {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface StarGlint {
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

/**
 * Pre-renders studio-lit Ivory Pearls & Chandelier-Gold Beads on warm silk.
 * Uses subtle natural warm contact shadows + realistic specular luster (zero neon AI glow).
 */
function createBeadSprite(
  radius: number,
  dpr: number,
  lit: boolean,
  isGoldBead: boolean
): HTMLCanvasElement {
  const pad = Math.ceil(radius * (lit ? 1.8 : 0.9));
  const size = Math.ceil((radius + pad) * 2);
  const off = document.createElement('canvas');
  off.width = Math.max(2, Math.ceil(size * dpr));
  off.height = Math.max(2, Math.ceil(size * dpr));
  const c = off.getContext('2d');
  if (!c) return off;

  c.scale(dpr, dpr);
  const cx = size / 2;
  const cy = size / 2;

  // 1. Soft sunlit golden aura when caught by the chandelier thread
  if (lit) {
    const aura = c.createRadialGradient(cx, cy, radius * 0.45, cx, cy, radius * 2.35);
    aura.addColorStop(0, 'rgba(232, 198, 114, 0.52)');
    aura.addColorStop(0.45, 'rgba(197, 155, 56, 0.22)');
    aura.addColorStop(1, 'rgba(248, 240, 223, 0)');
    c.fillStyle = aura;
    c.beginPath();
    c.arc(cx, cy, radius * 2.35, 0, Math.PI * 2);
    c.fill();
  }

  // 2. Natural warm silk drop shadow (grounds the bead like real jewelry photography)
  const shadow = c.createRadialGradient(
    cx + radius * 0.22,
    cy + radius * 0.3,
    radius * 0.1,
    cx + radius * 0.22,
    cy + radius * 0.3,
    radius * 1.28
  );
  shadow.addColorStop(0, lit ? 'rgba(122, 86, 22, 0.34)' : 'rgba(122, 86, 22, 0.22)');
  shadow.addColorStop(0.65, 'rgba(122, 86, 22, 0.08)');
  shadow.addColorStop(1, 'rgba(122, 86, 22, 0)');
  c.fillStyle = shadow;
  c.beginPath();
  c.arc(cx + radius * 0.22, cy + radius * 0.3, radius * 1.28, 0, Math.PI * 2);
  c.fill();

  // 3. Spherical bead body (Luminous Hyderabad Pearl or Burnished Chandelier Gold Bead)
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

  if (isGoldBead) {
    // Burnished metallic chandelier gold bead
    body.addColorStop(0, '#FFF9E2');
    body.addColorStop(0.28, '#F2D583');
    body.addColorStop(0.62, '#C89B35');
    body.addColorStop(0.88, '#966C18');
    body.addColorStop(1, '#6E4C0D');
  } else {
    // Realistic lustrous white-ivory pearl with warm champagne under-tone
    body.addColorStop(0, '#FFFFFF');
    body.addColorStop(0.32, '#FFFDF9');
    body.addColorStop(0.66, lit ? '#F7ECCF' : '#EFE6D5');
    body.addColorStop(0.9, lit ? '#D9BA74' : '#CFC2AA');
    body.addColorStop(1, lit ? '#A9822D' : '#A69882');
  }

  c.fillStyle = body;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Subtle reflected champagne bounce on bottom-right edge
  const bounce = c.createRadialGradient(
    cx + radius * 0.4,
    cy + radius * 0.42,
    0,
    cx + radius * 0.35,
    cy + radius * 0.36,
    radius * 0.65
  );
  bounce.addColorStop(0, 'rgba(255, 246, 214, 0.55)');
  bounce.addColorStop(1, 'rgba(255, 246, 214, 0)');
  c.fillStyle = bounce;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Crisp studio pinhole specular glint
  const spec = c.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.36,
    0,
    cx - radius * 0.34,
    cy - radius * 0.36,
    radius * 0.36
  );
  spec.addColorStop(0, 'rgba(255, 255, 255, 1)');
  spec.addColorStop(0.5, 'rgba(255, 253, 246, 0.55)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = spec;
  c.beginPath();
  c.arc(cx - radius * 0.34, cy - radius * 0.36, radius * 0.36, 0, Math.PI * 2);
  c.fill();

  c.restore();

  // Delicate fine gold bezel outline on illuminated pearls for crisp editorial clarity on ivory
  c.strokeStyle = isGoldBead
    ? 'rgba(138, 97, 20, 0.45)'
    : lit
      ? 'rgba(181, 136, 40, 0.5)'
      : 'rgba(166, 146, 114, 0.35)';
  c.lineWidth = 0.85;
  c.beginPath();
  c.arc(cx, cy, radius, 0, Math.PI * 2);
  c.stroke();

  return off;
}

function getRibbonPoint(t: number, width: number, height: number): { x: number; y: number } {
  const x = width * (0.14 + 0.72 * t);
  const y =
    height * 0.5 +
    Math.sin(t * Math.PI * 2 - 0.35) * (height * 0.17) -
    Math.sin(t * Math.PI) * (height * 0.04);
  return { x, y };
}

function getArchPoint(t: number, width: number, height: number): { x: number; y: number } {
  const archW = Math.min(width * 0.76, 480);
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
    const baseRadius = isMobile ? 8.2 : 9.8;

    let pearlDim = createBeadSprite(baseRadius, dpr, false, false);
    let pearlLit = createBeadSprite(baseRadius * 1.05, dpr, true, false);
    let goldDim = createBeadSprite(baseRadius * 0.68, dpr, false, true);
    let goldLit = createBeadSprite(baseRadius * 0.76, dpr, true, true);

    // Alternating luminous white pearls with delicate chandelier-gold spacer beads (every 3rd bead)
    const pearls: Pearl[] = Array.from({ length: pearlCount }, (_, i) => {
      const t = pearlCount > 1 ? i / (pearlCount - 1) : 0.5;
      const ribbon = getRibbonPoint(t, width, height);
      const scatterAngle = (i * 2.39996) % (Math.PI * 2);
      const scatterDist = (isMobile ? 26 : 44) + (i % 3) * 16;
      const bx = ribbon.x + Math.cos(scatterAngle) * scatterDist;
      const by = ribbon.y + Math.sin(scatterAngle) * scatterDist;
      const arch = getArchPoint(t, width, height);
      const isGoldBead = i % 3 === 1;

      return {
        id: i,
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        driftPhase: Math.random() * Math.PI * 2,
        radius: isGoldBead ? baseRadius * 0.72 : baseRadius,
        isGoldBead,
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

      pearlDim = createBeadSprite(baseRadius, dpr, false, false);
      pearlLit = createBeadSprite(baseRadius * 1.05, dpr, true, false);
      goldDim = createBeadSprite(baseRadius * 0.68, dpr, false, true);
      goldLit = createBeadSprite(baseRadius * 0.76, dpr, true, true);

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
    const glints: StarGlint[] = [];
    let phaseStart = performance.now();

    const drawStar = (x: number, y: number, r: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = PEARL_THREAD_CONFIG.colors.sparkleGold;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.4);
      ctx.lineTo(x + r * 0.55, y - r * 0.55);
      ctx.lineTo(x + r * 2.4, y);
      ctx.lineTo(x + r * 0.55, y + r * 0.55);
      ctx.lineTo(x, y + r * 2.4);
      ctx.lineTo(x - r * 0.55, y + r * 0.55);
      ctx.lineTo(x - r * 2.4, y);
      ctx.lineTo(x - r * 0.55, y - r * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawChandelierThread = (pts: { x: number; y: number }[], alpha = 1) => {
      if (pts.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft warm champagne sheen behind the gold filament
      ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.threadHighlight;
      ctx.globalAlpha = alpha * 0.55;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();

      // Crisp burnished metallic chandelier-gold wire
      const grad = ctx.createLinearGradient(0, 0, width, height * 0.5);
      grad.addColorStop(0, PEARL_THREAD_CONFIG.colors.threadDeep);
      grad.addColorStop(0.5, PEARL_THREAD_CONFIG.colors.threadGold);
      grad.addColorStop(1, PEARL_THREAD_CONFIG.colors.threadDeep);
      ctx.strokeStyle = grad;
      ctx.globalAlpha = alpha * 0.92;
      ctx.lineWidth = 1.65;
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      if (phaseRef.current === 'done') return;

      // Radiant White & Champagne Chandelier-Gold Silk Backdrop
      ctx.clearRect(0, 0, width, height);
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.06,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      bg.addColorStop(0, PEARL_THREAD_CONFIG.colors.bgCenter);
      bg.addColorStop(0.56, PEARL_THREAD_CONFIG.colors.bgMid);
      bg.addColorStop(1, PEARL_THREAD_CONFIG.colors.bgEdge);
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

        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const st = (s / steps) * eased;
          activeThreadPoints.push(getRibbonPoint(st, width, height));
        }

        for (const p of pearls) {
          if (!p.lit && eased >= p.ribbonT) {
            p.lit = true;
            p.bounceVel = 0.22;
            const target = getRibbonPoint(p.ribbonT, width, height);
            pulses.push({ x: target.x, y: target.y, radius: p.radius * 0.9, alpha: 0.85 });

            // Crisp tiny chandelier starlight glints
            for (let m = 0; m < 3; m++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 0.5 + Math.random() * 1.1;
              glints.push({
                x: target.x,
                y: target.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.25,
                alpha: 0.88,
                size: 1.5 + Math.random() * 1.4,
              });
            }
          }

          if (p.lit) {
            const target = getRibbonPoint(p.ribbonT, width, height);
            p.x += (target.x - p.x) * 0.22;
            p.y += (target.y - p.y) * 0.22;
            p.litLevel = Math.min(1, p.litLevel + 0.14);
          } else {
            p.x = p.baseX + Math.sin(now * 0.001 + p.driftPhase) * 5;
            p.y = p.baseY + Math.cos(now * 0.0009 + p.driftPhase) * 5;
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
        expandScale = 1 + eased * 1.9;
        expandAlpha = 1 - eased;

        if (t >= 1) {
          finishIntro(false);
          return;
        }
      }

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

      if (phaseRef.current === 'stringing') {
        drawChandelierThread(activeThreadPoints, 1);
        if (activeThreadPoints.length > 0) {
          const tip = activeThreadPoints[activeThreadPoints.length - 1];
          drawStar(tip.x, tip.y, 3.2, 0.9);
        }
      } else {
        drawChandelierThread(pearls, 1);
      }

      // Draw realistic ivory pearls & chandelier gold beads
      for (const p of pearls) {
        const dimS = p.isGoldBead ? goldDim : pearlDim;
        const litS = p.isGoldBead ? goldLit : pearlLit;

        if (p.litLevel < 0.98) {
          const ds = (dimS.width / dpr) * p.scale;
          ctx.save();
          ctx.globalAlpha = (1 - p.litLevel) * expandAlpha;
          ctx.drawImage(dimS, p.x - ds / 2, p.y - ds / 2, ds, ds);
          ctx.restore();
        }
        if (p.litLevel > 0.02) {
          const ls = (litS.width / dpr) * p.scale;
          ctx.save();
          ctx.globalAlpha = p.litLevel * expandAlpha;
          ctx.drawImage(litS, p.x - ls / 2, p.y - ls / 2, ls, ls);
          ctx.restore();
        }
      }

      // Delicate expanding gold ring ripples
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pl = pulses[i];
        pl.radius += 1.35;
        pl.alpha *= 0.89;
        if (pl.alpha < 0.02) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = pl.alpha * expandAlpha;
        ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.threadGold;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, pl.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Crisp 4-point chandelier starlight glints
      for (let i = glints.length - 1; i >= 0; i--) {
        const g = glints[i];
        g.x += g.vx;
        g.y += g.vy;
        g.alpha *= 0.92;
        if (g.alpha < 0.03) {
          glints.splice(i, 1);
          continue;
        }
        drawStar(g.x, g.y, g.size, g.alpha * expandAlpha);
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
      style={{ backgroundColor: PEARL_THREAD_CONFIG.colors.bgMid }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Minimal Skip Button in Burnished Gold */}
      <button
        type="button"
        onClick={() => finishIntro(true)}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 text-[11px] font-medium tracking-[0.2em] uppercase text-[#8C6820]/80 hover:text-[#171410] transition-colors cursor-pointer"
      >
        {PEARL_THREAD_CONFIG.skipLabel}
      </button>

      {/* Bespoke Chandelier-Gold ASHVAS EVENTS Logo Inside the Pearl & Gold Arch */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ease-out ${
          showLogo
            ? expandingOut
              ? 'opacity-0 scale-110'
              : 'opacity-100 scale-100'
            : 'opacity-0 scale-95'
        }`}
      >
        <AshvasLogo variant="full" tone="light" size="md" />
      </div>
    </div>
  );
}
