'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface FirecrackerCanvasHandle {
  burstAt: (clientX: number, clientY: number) => void;
}

interface FirecrackerCanvasProps {
  mode: 'curtain' | 'hero';
  active?: boolean;
  className?: string;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  twinkle: number;
  phase: number;
  trail: { x: number; y: number }[];
}

interface FlashRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const CURTAIN_PALETTE = ['#F7D894', '#FFF1CE', '#EAB95A', '#DF8B3B', '#D4663A'];
const HERO_PALETTE = ['#9E6410', '#B57C1F', '#C44D24', '#7D4B09', '#D18921'];

export const FirecrackerCanvas = forwardRef<
  FirecrackerCanvasHandle,
  FirecrackerCanvasProps
>(function FirecrackerCanvas({ mode, active = true, className = '' }, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<((x: number, y: number, intense?: boolean) => void) | null>(
    null
  );

  useImperativeHandle(ref, () => ({
    burstAt(clientX: number, clientY: number) {
      const canvas = canvasRef.current;
      if (!canvas || !spawnBurstRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      spawnBurstRef.current(x, y, true);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastAutoLaunch = 0;

    const palette = mode === 'curtain' ? CURTAIN_PALETTE : HERO_PALETTE;
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const rings: FlashRing[] = [];

    const pickColor = () => palette[Math.floor(Math.random() * palette.length)];

    const spawnBurst = (x: number, y: number, intense = false) => {
      const baseColor = pickColor();
      const secondColor = pickColor();
      const count =
        mode === 'curtain'
          ? intense
            ? 56
            : 44
          : intense
            ? 42
            : 26;

      rings.push({
        x,
        y,
        radius: 4,
        maxRadius: mode === 'curtain' ? 76 : intense ? 78 : 54,
        alpha: mode === 'curtain' ? 0.58 : intense ? 0.56 : 0.36,
        color: baseColor,
      });

      for (let i = 0; i < count; i++) {
        const angle =
          (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speedBase =
          mode === 'curtain'
            ? 1.8 + Math.random() * 4.4
            : intense
              ? 1.8 + Math.random() * 4.2
              : 1.25 + Math.random() * 2.8;

        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speedBase,
          vy: Math.sin(angle) * speedBase - (mode === 'curtain' ? 0.45 : 0.28),
          alpha: mode === 'curtain' ? 0.96 : intense ? 0.95 : 0.78,
          decay:
            mode === 'curtain'
              ? 0.011 + Math.random() * 0.009
              : 0.01 + Math.random() * 0.009,
          size:
            mode === 'curtain'
              ? 1.2 + Math.random() * 1.9
              : intense
                ? 1.35 + Math.random() * 1.8
                : 1.15 + Math.random() * 1.55,
          color: i % 3 === 0 ? secondColor : baseColor,
          twinkle: Math.random() > 0.4 ? 1 : 0,
          phase: Math.random() * Math.PI * 2,
          trail: [{ x, y }],
        });
      }
    };

    spawnBurstRef.current = spawnBurst;

    const launchRocket = (biasedSky = false) => {
      if (width < 40 || height < 40) return;

      // In hero mode, gently favor spacious upper/outer sky regions
      let startX = width * (0.14 + Math.random() * 0.72);
      if (biasedSky && width > 900) {
        const zones = [
          width * (0.08 + Math.random() * 0.26),
          width * (0.42 + Math.random() * 0.16),
          width * (0.82 + Math.random() * 0.12),
        ];
        startX = zones[Math.floor(Math.random() * zones.length)];
      }

      const targetY =
        mode === 'curtain'
          ? height * (0.18 + Math.random() * 0.36)
          : height * (0.14 + Math.random() * 0.34);

      rockets.push({
        x: startX,
        y: height + 8,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(mode === 'curtain' ? 7.8 + Math.random() * 3.2 : 6.4 + Math.random() * 2.4),
        targetY,
        color: pickColor(),
        trail: [{ x: startX, y: height + 8 }],
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Immediate opening salvo so frame 1 already feels celebratory
    if (mode === 'curtain') {
      spawnBurst(width * 0.28, height * 0.34, false);
      window.setTimeout(() => spawnBurst(width * 0.72, height * 0.28, false), 220);
      window.setTimeout(() => launchRocket(false), 380);
    } else {
      window.setTimeout(() => spawnBurst(width * 0.46, height * 0.24, false), 350);
    }

    const drawFourPointStar = (x: number, y: number, r: number, color: string, a: number) => {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.2);
      ctx.lineTo(x + r * 0.55, y - r * 0.55);
      ctx.lineTo(x + r * 2.2, y);
      ctx.lineTo(x + r * 0.55, y + r * 0.55);
      ctx.lineTo(x, y + r * 2.2);
      ctx.lineTo(x - r * 0.55, y + r * 0.55);
      ctx.lineTo(x - r * 2.2, y);
      ctx.lineTo(x - r * 0.55, y - r * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const interval = mode === 'curtain' ? 460 : 1850;
      if (now - lastAutoLaunch > interval && rockets.length < 4 && sparks.length < 280) {
        lastAutoLaunch = now;
        launchRocket(mode === 'hero');
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.986;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        ctx.save();
        ctx.strokeStyle = r.color;
        ctx.lineCap = 'round';
        for (let t = 1; t < r.trail.length; t++) {
          const p0 = r.trail[t - 1];
          const p1 = r.trail[t];
          ctx.globalAlpha = (t / r.trail.length) * (mode === 'curtain' ? 0.72 : 0.42);
          ctx.lineWidth = (t / r.trail.length) * 1.8;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();

        if (r.y <= r.targetY || r.vy > -1.4) {
          spawnBurst(r.x, r.y, false);
          rockets.splice(i, 1);
        }
      }

      // Update & draw subtle expansion flash rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.radius += (ring.maxRadius - ring.radius) * 0.12;
        ring.alpha *= 0.91;

        if (ring.alpha < 0.015) {
          rings.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = ring.alpha;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw falling firecracker sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.055; // soft gravity
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle
          ? 0.6 + 0.4 * Math.sin(now * 0.018 + s.phase)
          : 1;
        const drawAlpha = Math.max(0, Math.min(1, s.alpha * flicker));

        // Spark tail
        if (s.trail.length > 1) {
          ctx.save();
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.72;
          ctx.lineCap = 'round';
          ctx.globalAlpha = drawAlpha * 0.45;
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.stroke();
          ctx.restore();
        }

        // Spark head / glint
        if (s.twinkle && s.alpha > 0.45) {
          drawFourPointStar(s.x, s.y, s.size * 0.95, s.color, drawAlpha);
        } else {
          ctx.save();
          ctx.globalAlpha = drawAlpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      spawnBurstRef.current = null;
    };
  }, [mode, active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
});
