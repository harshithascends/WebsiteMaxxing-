'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * ============================================================================
 * THE PEARL THREAD — CENTRAL SETTINGS OBJECT
 * Easily customize timings, palette, brand copy, and milestones in one place.
 * ============================================================================
 */
export const PEARL_THREAD_CONFIG = {
  companyName: 'Ashvas Events',
  teluguMark: 'అశ్వస్',
  tagline: 'Every detail, strung together.',
  hintText: 'Swipe to string your celebration',
  skipLabel: 'Skip',
  milestones: ['Venue', 'Décor', 'Food', 'Music'] as const,
  sessionKey: 'ashvas_pearl_thread_seen_v1',

  colors: {
    midnightBg: '#0B1026',
    midnightCenter: '#131B3E',
    midnightEdge: '#060916',
    pearlIvory: '#F5EFE6',
    champagneGold: '#C9A45C',
    goldHighlight: '#F5E0AF',
    mutedIvory: 'rgba(245, 239, 230, 0.68)',
  },

  timings: {
    idleAutoStartMs: 3000,       // Plays automatically after 3s without input
    autoStringDurationMs: 2050,  // Auto-stringing sweep duration
    archFormDurationMs: 900,     // Strand curves into the grand pearl arch
    logoHoldDurationMs: 950,     // Crest + tagline settle inside the arch
    expandRevealDurationMs: 850, // Arch expands beyond viewport into homepage
    // Total automatic sequence: 2050 + 900 + 950 + 850 = 4750ms (< 5 seconds)
  },

  pearls: {
    desktopCount: 23,
    mobileCount: 17,
    captureRadiusDesktop: 88,
    captureRadiusMobile: 78,
    completionRatio: 0.78, // Stringing 78% of pearls smoothly sweeps remaining into the arch
  },
} as const;

type Phase = 'idle' | 'threading' | 'auto' | 'forming' | 'holding' | 'expanding' | 'done';

interface Pearl {
  id: number;
  // Current screen position
  x: number;
  y: number;
  vx: number;
  vy: number;
  // Ambient drift parameters
  baseX: number;
  baseY: number;
  driftAmpX: number;
  driftAmpY: number;
  driftSpeed: number;
  driftPhase: number;
  // Visual depth (0 = soft far, 1 = mid, 2 = crisp near)
  depthTier: 0 | 1 | 2;
  radius: number;
  shimmerPhase: number;
  // Stringing state
  captured: boolean;
  captureOrder: number;
  captureProgress: number; // 0 -> 1 spring glide
  bounceVel: number;
  scale: number;
  // Arch formation coordinates
  startX: number;
  startY: number;
  archX: number;
  archY: number;
}

interface ThreadPoint {
  x: number;
  y: number;
}

interface Glint {
  x: number;
  y: number;
  alpha: number;
  size: number;
}

interface PearlThreadIntroProps {
  /** Incrementing this bypasses sessionStorage so the user can replay anytime. */
  replayNonce: number;
  onRevealStart: () => void;
  onComplete: () => void;
}

/**
 * Pre-renders a realistic multi-stop pearl onto an offscreen canvas.
 * Avoids per-frame shadowBlur/filter costs for smooth 60fps on mid-range Android.
 */
function createPearlSprite(
  radius: number,
  dpr: number,
  blurLevel: 0 | 1 | 2
): HTMLCanvasElement {
  const pad = Math.ceil(radius * (blurLevel === 0 ? 0.9 : 0.65));
  const size = Math.ceil((radius + pad) * 2);
  const off = document.createElement('canvas');
  off.width = Math.max(2, Math.ceil(size * dpr));
  off.height = Math.max(2, Math.ceil(size * dpr));
  const c = off.getContext('2d');
  if (!c) return off;

  c.scale(dpr, dpr);
  const cx = size / 2;
  const cy = size / 2;

  // Soft depth aura for distant loose pearls
  if (blurLevel === 0) {
    const bokeh = c.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.65);
    bokeh.addColorStop(0, 'rgba(245, 239, 230, 0.52)');
    bokeh.addColorStop(0.55, 'rgba(214, 198, 178, 0.22)');
    bokeh.addColorStop(1, 'rgba(11, 16, 38, 0)');
    c.fillStyle = bokeh;
    c.beginPath();
    c.arc(cx, cy, radius * 1.65, 0, Math.PI * 2);
    c.fill();
    return off;
  }

  // 1. Soft dark drop shadow
  const shadow = c.createRadialGradient(
    cx + radius * 0.22,
    cy + radius * 0.28,
    radius * 0.15,
    cx + radius * 0.22,
    cy + radius * 0.28,
    radius * 1.32
  );
  shadow.addColorStop(0, 'rgba(3, 5, 16, 0.52)');
  shadow.addColorStop(0.65, 'rgba(3, 5, 16, 0.18)');
  shadow.addColorStop(1, 'rgba(3, 5, 16, 0)');
  c.fillStyle = shadow;
  c.beginPath();
  c.arc(cx + radius * 0.22, cy + radius * 0.28, radius * 1.32, 0, Math.PI * 2);
  c.fill();

  // 2. Primary spherical nacre body gradient
  const body = c.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.34,
    radius * 0.08,
    cx,
    cy,
    radius
  );
  body.addColorStop(0, '#FFFFFF');
  body.addColorStop(0.24, '#FCF8F1');
  body.addColorStop(0.58, '#EFE6D8');
  body.addColorStop(0.84, '#C5B8A5');
  body.addColorStop(1, '#796E65');

  c.save();
  c.beginPath();
  c.arc(cx, cy, radius, 0, Math.PI * 2);
  c.clip();

  c.fillStyle = body;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // 3. Subtle iridescent rose & pale-aqua mother-of-pearl overtone
  const iridRose = c.createRadialGradient(
    cx + radius * 0.28,
    cy - radius * 0.18,
    radius * 0.05,
    cx + radius * 0.2,
    cy - radius * 0.1,
    radius * 0.95
  );
  iridRose.addColorStop(0, 'rgba(241, 206, 214, 0.38)');
  iridRose.addColorStop(0.6, 'rgba(201, 164, 92, 0.12)');
  iridRose.addColorStop(1, 'rgba(241, 206, 214, 0)');
  c.fillStyle = iridRose;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  const iridAqua = c.createRadialGradient(
    cx - radius * 0.22,
    cy + radius * 0.35,
    radius * 0.05,
    cx - radius * 0.2,
    cy + radius * 0.3,
    radius * 0.78
  );
  iridAqua.addColorStop(0, 'rgba(194, 224, 232, 0.3)');
  iridAqua.addColorStop(1, 'rgba(194, 224, 232, 0)');
  c.fillStyle = iridAqua;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // 4. Warm champagne-gold reflected bounce light along bottom-right crescent
  const rim = c.createRadialGradient(
    cx + radius * 0.42,
    cy + radius * 0.44,
    radius * 0.05,
    cx + radius * 0.35,
    cy + radius * 0.38,
    radius * 0.7
  );
  rim.addColorStop(0, 'rgba(232, 201, 137, 0.5)');
  rim.addColorStop(1, 'rgba(201, 164, 92, 0)');
  c.fillStyle = rim;
  c.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // 5. Crisp specular studio highlight
  const spec = c.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.36,
    0,
    cx - radius * 0.34,
    cy - radius * 0.36,
    radius * 0.36
  );
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
  spec.addColorStop(0.45, 'rgba(255, 253, 248, 0.55)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = spec;
  c.beginPath();
  c.arc(cx - radius * 0.34, cy - radius * 0.36, radius * 0.36, 0, Math.PI * 2);
  c.fill();

  c.restore();

  // Mid-depth softening veil
  if (blurLevel === 1) {
    c.globalAlpha = 0.25;
    c.fillStyle = PEARL_THREAD_CONFIG.colors.midnightBg;
    c.beginPath();
    c.arc(cx, cy, radius, 0, Math.PI * 2);
    c.fill();
  }

  return off;
}

/** Computes an elegant tall architectural arch point for t in [0, 1]. */
function getArchPoint(t: number, width: number, height: number): { x: number; y: number } {
  const archW = Math.min(width * 0.76, 460);
  const archH = Math.min(height * 0.64, 540);
  const cx = width * 0.5;
  const bottomY = height * 0.5 + archH * 0.48;
  const straightH = archH * 0.44;
  const semiRadiusX = archW * 0.5;
  const semiRadiusY = archH - straightH;
  const springY = bottomY - straightH;

  // Perimeter weighting: left leg (0..0.24), curved crown (0.24..0.76), right leg (0.76..1.0)
  if (t <= 0.24) {
    const u = t / 0.24;
    return {
      x: cx - semiRadiusX,
      y: bottomY - u * straightH,
    };
  }
  if (t >= 0.76) {
    const u = (t - 0.76) / 0.24;
    return {
      x: cx + semiRadiusX,
      y: springY + u * straightH,
    };
  }
  const arcU = (t - 0.24) / 0.52;
  const angle = Math.PI + arcU * Math.PI; // PI -> 2*PI (left -> top -> right)
  return {
    x: cx + Math.cos(angle) * semiRadiusX,
    y: springY + Math.sin(angle) * semiRadiusY,
  };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function PearlThreadIntro({
  replayNonce,
  onRevealStart,
  onComplete,
}: PearlThreadIntroProps) {
  const [visible, setVisible] = useState(false);
  const [milestoneIdx, setMilestoneIdx] = useState<number>(-1);
  const [showHint, setShowHint] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [expandingOut, setExpandingOut] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>('idle');
  const rafRef = useRef<number>(0);
  const finishedRef = useRef(false);
  const logoShownRef = useRef(false);

  // Trigger clean dismissal & remove canvas/RAF completely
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
        // Ignore storage errors in private browsing
      }

      document.documentElement.removeAttribute('data-pearl-intro');

      if (skipped) {
        onRevealStart();
      }
      setVisible(false);
      onComplete();
    },
    [onComplete, onRevealStart]
  );

  // Decide whether to play on mount or replay
  useEffect(() => {
    finishedRef.current = false;
    logoShownRef.current = false;
    phaseRef.current = 'idle';
    setMilestoneIdx(-1);
    setShowHint(true);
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
      document.documentElement.removeAttribute('data-pearl-intro');
      setVisible(false);
      onRevealStart();
      onComplete();
      return;
    }

    setVisible(true);
  }, [replayNonce, onComplete, onRevealStart]);

  // Main Canvas physics & storyboard loop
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
    const captureRadius = isMobile
      ? PEARL_THREAD_CONFIG.pearls.captureRadiusMobile
      : PEARL_THREAD_CONFIG.pearls.captureRadiusDesktop;

    // Pre-rendered realistic pearl sprite cache (3 depth tiers)
    const baseRadius = isMobile ? 9.5 : 11.5;
    let sprites: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement] = [
      createPearlSprite(baseRadius * 0.85, dpr, 0),
      createPearlSprite(baseRadius * 0.96, dpr, 1),
      createPearlSprite(baseRadius * 1.08, dpr, 2),
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sprites = [
        createPearlSprite(baseRadius * 0.85, dpr, 0),
        createPearlSprite(baseRadius * 0.96, dpr, 1),
        createPearlSprite(baseRadius * 1.08, dpr, 2),
      ];

      // Keep arch target positions responsive on resize
      pearls.forEach((p, idx) => {
        const t = pearlCount > 1 ? idx / (pearlCount - 1) : 0.5;
        const pt = getArchPoint(t, width, height);
        p.archX = pt.x;
        p.archY = pt.y;
      });
    };

    // Scatter loose pearls gracefully across the midnight canvas
    const pearls: Pearl[] = Array.from({ length: pearlCount }, (_, i) => {
      const cols = isMobile ? 4 : 6;
      const rows = Math.ceil(pearlCount / cols);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cellW = (width * 0.8) / cols;
      const cellH = (height * 0.68) / rows;
      const bx = width * 0.1 + (col + 0.25 + Math.random() * 0.5) * cellW;
      const by = height * 0.16 + (row + 0.2 + Math.random() * 0.6) * cellH;
      const depthTier = (i % 5 === 0 ? 0 : i % 3 === 0 ? 1 : 2) as 0 | 1 | 2;
      const t = pearlCount > 1 ? i / (pearlCount - 1) : 0.5;
      const archPt = getArchPoint(t, width, height);

      return {
        id: i,
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        baseX: bx,
        baseY: by,
        driftAmpX: 10 + Math.random() * 18,
        driftAmpY: 8 + Math.random() * 16,
        driftSpeed: 0.00045 + Math.random() * 0.0005,
        driftPhase: Math.random() * Math.PI * 2,
        depthTier,
        radius: baseRadius * (depthTier === 0 ? 0.84 : depthTier === 1 ? 0.96 : 1.08),
        shimmerPhase: Math.random() * Math.PI * 2,
        captured: false,
        captureOrder: -1,
        captureProgress: 0,
        bounceVel: 0,
        scale: 1,
        startX: bx,
        startY: by,
        archX: archPt.x,
        archY: archPt.y,
      };
    });

    resize();
    window.addEventListener('resize', resize);

    const threadPoints: ThreadPoint[] = [];
    const glints: Glint[] = [];
    let capturedList: Pearl[] = [];
    let pointerActive = false;
    let pointerDownTime = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pointerMovedDist = 0;
    let lastMilestone = -1;

    let phaseStartTime = performance.now();
    const mountTime = phaseStartTime;
    let userHasInteracted = false;

    const updateMilestoneByRatio = (ratio: number) => {
      const count = PEARL_THREAD_CONFIG.milestones.length;
      let next = -1;
      if (ratio >= 0.14) next = 0;
      if (ratio >= 0.36) next = 1;
      if (ratio >= 0.58) next = 2;
      if (ratio >= 0.76) next = 3;
      next = Math.min(count - 1, next);
      if (next > lastMilestone) {
        lastMilestone = next;
        setMilestoneIdx(next);
      }
    };

    const capturePearl = (p: Pearl) => {
      if (p.captured) return;
      p.captured = true;
      p.captureOrder = capturedList.length;
      p.depthTier = 2; // Pull into crisp foreground focus
      p.bounceVel = 0.24; // Gentle spring settle bounce
      capturedList.push(p);

      glints.push({
        x: p.x,
        y: p.y,
        alpha: 0.95,
        size: p.radius * 1.4,
      });

      const ratio = capturedList.length / pearlCount;
      updateMilestoneByRatio(ratio);

      if (
        phaseRef.current === 'threading' &&
        ratio >= PEARL_THREAD_CONFIG.pearls.completionRatio
      ) {
        beginArchFormation(performance.now());
      }
    };

    const beginAutoSequence = (now: number) => {
      if (
        phaseRef.current === 'auto' ||
        phaseRef.current === 'forming' ||
        phaseRef.current === 'holding' ||
        phaseRef.current === 'expanding' ||
        phaseRef.current === 'done'
      ) {
        return;
      }
      phaseRef.current = 'auto';
      phaseStartTime = now;
      setShowHint(false);
    };

    const beginArchFormation = (now: number) => {
      if (
        phaseRef.current === 'forming' ||
        phaseRef.current === 'holding' ||
        phaseRef.current === 'expanding' ||
        phaseRef.current === 'done'
      ) {
        return;
      }
      phaseRef.current = 'forming';
      phaseStartTime = now;
      setShowHint(false);
      // Ensure final milestone has surfaced before fading into the arch tagline
      setMilestoneIdx(PEARL_THREAD_CONFIG.milestones.length - 1);

      // Capture any remaining uncaptured pearls & assign ordered arch slots
      const remaining = pearls
        .filter((p) => !p.captured)
        .sort((a, b) => a.x - b.x);
      const ordered = [...capturedList, ...remaining];
      capturedList = ordered;

      ordered.forEach((p, idx) => {
        p.captured = true;
        p.depthTier = 2;
        p.captureOrder = idx;
        p.startX = p.x;
        p.startY = p.y;
        const t = ordered.length > 1 ? idx / (ordered.length - 1) : 0.5;
        const pt = getArchPoint(t, width, height);
        p.archX = pt.x;
        p.archY = pt.y;
      });
    };

    const addThreadPoint = (x: number, y: number) => {
      const last = threadPoints[threadPoints.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) > 8) {
        threadPoints.push({ x, y });
        if (threadPoints.length > 64) threadPoints.shift();
      }

      // Magnetically attract nearby loose pearls onto the gold thread
      for (const p of pearls) {
        if (!p.captured && Math.hypot(p.x - x, p.y - y) <= captureRadius) {
          capturePearl(p);
        }
      }
    };

    // Pointer & touch handlers (mouse move threads immediately; touch swipe threads; single tap auto-completes)
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('button')) return;
      userHasInteracted = true;
      pointerActive = true;
      pointerDownTime = performance.now();
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      pointerMovedDist = 0;

      if (phaseRef.current === 'idle') {
        phaseRef.current = 'threading';
        setShowHint(false);
      }
      if (phaseRef.current === 'threading') {
        addThreadPoint(e.clientX, e.clientY);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const isMouse = e.pointerType === 'mouse';
      if (!isMouse && !pointerActive) return;

      if (pointerActive) {
        pointerMovedDist += Math.hypot(
          e.clientX - pointerDownX,
          e.clientY - pointerDownY
        );
      }

      if (phaseRef.current === 'idle') {
        userHasInteracted = true;
        phaseRef.current = 'threading';
        setShowHint(false);
      }

      if (phaseRef.current === 'threading') {
        addThreadPoint(e.clientX, e.clientY);
      }
    };

    const onPointerUp = () => {
      if (!pointerActive) return;
      pointerActive = false;
      const elapsed = performance.now() - pointerDownTime;
      // Single tap / click completes the sequence automatically
      if (elapsed < 340 && pointerMovedDist < 18) {
        if (phaseRef.current === 'idle' || phaseRef.current === 'threading') {
          beginAutoSequence(performance.now());
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro(true);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    // Draw smooth gold silk thread connecting points
    const drawGoldStrand = (
      pts: { x: number; y: number }[],
      alpha = 1,
      lineWidth = 1.65
    ) => {
      if (pts.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft gold glow stroke
      ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.champagneGold;
      ctx.globalAlpha = alpha * 0.34;
      ctx.lineWidth = lineWidth * 3.2;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();

      // Fine crisp gold silk filament
      ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.goldHighlight;
      ctx.globalAlpha = alpha * 0.92;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      if (phaseRef.current === 'done') return;

      // 3-second idle auto-start trigger
      if (
        phaseRef.current === 'idle' &&
        !userHasInteracted &&
        now - mountTime >= PEARL_THREAD_CONFIG.timings.idleAutoStartMs
      ) {
        beginAutoSequence(now);
      }

      // Clear & paint deep midnight velvet sky
      ctx.clearRect(0, 0, width, height);
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.05,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      bgGrad.addColorStop(0, PEARL_THREAD_CONFIG.colors.midnightCenter);
      bgGrad.addColorStop(0.55, PEARL_THREAD_CONFIG.colors.midnightBg);
      bgGrad.addColorStop(1, PEARL_THREAD_CONFIG.colors.midnightEdge);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Update phase choreography
      let expandScale = 1;
      let expandAlpha = 1;

      if (phaseRef.current === 'auto') {
        const elapsed = now - phaseStartTime;
        const t = Math.min(1, elapsed / PEARL_THREAD_CONFIG.timings.autoStringDurationMs);
        const eased = easeInOutQuart(t);

        // Graceful sweeping S-curve across the canvas that collects every pearl
        const sweepX = width * (0.14 + 0.72 * eased);
        const sweepY =
          height * 0.52 +
          Math.sin(eased * Math.PI * 2.2 - 0.5) * (height * 0.24);
        addThreadPoint(sweepX, sweepY);

        // Progressively pull pearls into the strand so every pearl is captured cleanly
        const targetCaptured = Math.ceil(eased * pearlCount);
        const uncaptured = pearls
          .filter((p) => !p.captured)
          .sort(
            (a, b) =>
              Math.hypot(a.x - sweepX, a.y - sweepY) -
              Math.hypot(b.x - sweepX, b.y - sweepY)
          );
        while (capturedList.length < targetCaptured && uncaptured.length > 0) {
          const next = uncaptured.shift();
          if (next) capturePearl(next);
        }

        if (t >= 1) {
          beginArchFormation(now);
        }
      } else if (phaseRef.current === 'forming') {
        const elapsed = now - phaseStartTime;
        const t = Math.min(1, elapsed / PEARL_THREAD_CONFIG.timings.archFormDurationMs);
        const eased = easeOutCubic(t);

        for (const p of capturedList) {
          p.x = p.startX + (p.archX - p.startX) * eased;
          p.y = p.startY + (p.archY - p.startY) * eased;
        }

        if (t >= 0.42 && !logoShownRef.current) {
          logoShownRef.current = true;
          setShowLogo(true);
          setMilestoneIdx(-1);
        }

        if (t >= 1) {
          phaseRef.current = 'holding';
          phaseStartTime = now;
        }
      } else if (phaseRef.current === 'holding') {
        // Subtle living breath on the completed pearl arch
        const elapsed = now - phaseStartTime;
        const breath = Math.sin(elapsed * 0.004) * 1.4;
        for (const p of capturedList) {
          p.x = p.archX;
          p.y = p.archY + breath;
        }
        if (elapsed >= PEARL_THREAD_CONFIG.timings.logoHoldDurationMs) {
          phaseRef.current = 'expanding';
          phaseStartTime = now;
          setExpandingOut(true);
          onRevealStart();
        }
      } else if (phaseRef.current === 'expanding') {
        const elapsed = now - phaseStartTime;
        const t = Math.min(1, elapsed / PEARL_THREAD_CONFIG.timings.expandRevealDurationMs);
        const eased = easeInOutQuart(t);
        expandScale = 1 + eased * 1.85;
        expandAlpha = 1 - eased;

        if (t >= 1) {
          finishIntro(false);
          return;
        }
      }

      // Update loose & threaded pearl physics
      for (const p of pearls) {
        // Gentle spring bounce recovery
        if (Math.abs(p.bounceVel) > 0.001 || Math.abs(p.scale - 1) > 0.001) {
          p.scale += p.bounceVel;
          p.bounceVel += (1 - p.scale) * 0.16;
          p.bounceVel *= 0.78;
        } else {
          p.scale = 1;
        }

        if (!p.captured) {
          // Calm ambient drifting in midnight space
          p.x =
            p.baseX + Math.sin(now * p.driftSpeed + p.driftPhase) * p.driftAmpX;
          p.y =
            p.baseY +
            Math.cos(now * p.driftSpeed * 0.85 + p.driftPhase) * p.driftAmpY;
        } else if (
          phaseRef.current === 'threading' ||
          phaseRef.current === 'auto'
        ) {
          // Glide captured pearls smoothly onto spaced knots along the active gold thread
          if (threadPoints.length >= 2) {
            const idxRatio =
              capturedList.length > 1
                ? p.captureOrder / Math.max(capturedList.length - 1, 1)
                : 1;
            const ptFloat = idxRatio * (threadPoints.length - 1);
            const i0 = Math.floor(ptFloat);
            const i1 = Math.min(threadPoints.length - 1, i0 + 1);
            const frac = ptFloat - i0;
            const targetX =
              threadPoints[i0].x + (threadPoints[i1].x - threadPoints[i0].x) * frac;
            const targetY =
              threadPoints[i0].y + (threadPoints[i1].y - threadPoints[i0].y) * frac;

            // Spring glide toward the thread knot
            p.vx = (p.vx + (targetX - p.x) * 0.11) * 0.76;
            p.vy = (p.vy + (targetY - p.y) * 0.11) * 0.76;
            p.x += p.vx;
            p.y += p.vy;
          }
        }
      }

      ctx.save();
      if (expandScale !== 1) {
        ctx.translate(width * 0.5, height * 0.5);
        ctx.scale(expandScale, expandScale);
        ctx.translate(-width * 0.5, -height * 0.5);
        ctx.globalAlpha = expandAlpha;
      }

      // Draw fine gold thread
      if (
        phaseRef.current === 'forming' ||
        phaseRef.current === 'holding' ||
        phaseRef.current === 'expanding'
      ) {
        drawGoldStrand(capturedList, 1, 1.8);
      } else if (threadPoints.length > 1) {
        drawGoldStrand(threadPoints, 0.92, 1.5);
      }

      // Draw pearls sorted back-to-front by depthTier
      const drawOrder = [...pearls].sort((a, b) => a.depthTier - b.depthTier);
      for (const p of drawOrder) {
        const sprite = sprites[p.depthTier];
        const drawSize = (sprite.width / dpr) * p.scale;
        ctx.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);

        // Subtle iridescent shimmer glint on foreground pearls
        if (p.depthTier === 2) {
          const shimmer = 0.5 + 0.5 * Math.sin(now * 0.0024 + p.shimmerPhase);
          if (shimmer > 0.72) {
            ctx.save();
            ctx.globalAlpha = (shimmer - 0.72) * 1.4 * expandAlpha;
            ctx.fillStyle = '#FFFDF8';
            ctx.beginPath();
            ctx.arc(
              p.x - p.radius * 0.34,
              p.y - p.radius * 0.36,
              p.radius * 0.22,
              0,
              Math.PI * 2
            );
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Capture sparkle glints
      for (let i = glints.length - 1; i >= 0; i--) {
        const g = glints[i];
        g.alpha *= 0.89;
        g.size *= 1.035;
        if (g.alpha < 0.02) {
          glints.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = g.alpha * expandAlpha;
        ctx.strokeStyle = PEARL_THREAD_CONFIG.colors.goldHighlight;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.stroke();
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
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, finishIntro, onRevealStart]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={`${PEARL_THREAD_CONFIG.companyName} — The Pearl Thread Intro`}
      className={`fixed inset-0 z-[100] overflow-hidden select-none touch-none transition-opacity duration-700 ease-out ${
        expandingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: PEARL_THREAD_CONFIG.colors.midnightBg }}
    >
      {/* Full-Bleed High-DPI 2D Pearl & Gold Thread Canvas */}
      <canvas ref={canvasRef} className="block h-full w-full cursor-crosshair" />

      {/* Always-Visible Skip Button */}
      <button
        type="button"
        onClick={() => finishIntro(true)}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 border-b border-[#C9A45C]/50 pb-1 font-editorial-mono text-[11px] tracking-[0.22em] uppercase text-[#F5EFE6]/85 hover:text-[#C9A45C] hover:border-[#C9A45C] transition-colors cursor-pointer"
      >
        {PEARL_THREAD_CONFIG.skipLabel} ↗
      </button>

      {/* Subtle Top-Left City of Pearls Mark */}
      <div className="pointer-events-none absolute top-6 left-6 sm:top-8 sm:left-10 z-20 flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" aria-hidden="true" />
        <span className="font-editorial-mono text-[10px] tracking-[0.24em] uppercase text-[#F5EFE6]/55">
          Hyderabad · City of Pearls
        </span>
      </div>

      {/* Opening Interactive Hint */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute inset-x-0 bottom-12 sm:bottom-14 z-20 flex flex-col items-center gap-2.5 px-6 text-center transition-all duration-700 ${
          showHint
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3'
        }`}
      >
        <p className="font-editorial text-2xl sm:text-3xl italic tracking-[0.01em] text-[#F5EFE6]/92">
          {PEARL_THREAD_CONFIG.hintText}
        </p>
        <span className="font-editorial-mono text-[10px] tracking-[0.22em] uppercase text-[#C9A45C]/80">
          Swipe or tap once to begin
        </span>
      </div>

      {/* Sequential Milestone Words (Venue · Décor · Food · Music) */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
      >
        {milestoneIdx >= 0 && !showLogo && (
          <div
            key={milestoneIdx}
            className="flex flex-col items-center text-center animate-[pearlMilestoneIn_0.55s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <span className="font-editorial-mono text-[10.5px] tracking-[0.26em] uppercase text-[#C9A45C]">
              0{milestoneIdx + 1} / 0{PEARL_THREAD_CONFIG.milestones.length}
            </span>
            <span className="mt-1 font-editorial text-[clamp(44px,8vw,84px)] leading-none text-[#F5EFE6] tracking-[-0.01em]">
              {PEARL_THREAD_CONFIG.milestones[milestoneIdx]}
            </span>
          </div>
        )}
      </div>

      {/* Arch Formation Logo & Tagline Reveal */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center transition-all duration-700 ease-out ${
          showLogo
            ? expandingOut
              ? 'opacity-0 scale-110'
              : 'opacity-100 scale-100'
            : 'opacity-0 scale-95'
        }`}
      >
        {/* Minimalist Champagne-Gold Ashvas Hexagonal Crest */}
        <svg
          width="48"
          height="54"
          viewBox="0 0 44 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-3"
        >
          <path
            d="M22 2.5L40.5 13.2V34.8L22 45.5L3.5 34.8V13.2L22 2.5Z"
            stroke="#C9A45C"
            strokeWidth="1.4"
          />
          <path
            d="M22 7.2L36.5 15.6V32.4L22 40.8L7.5 32.4V15.6L22 7.2Z"
            stroke="#C9A45C"
            strokeOpacity="0.4"
            strokeWidth="0.9"
          />
          <path
            d="M22 13.5C24 17.6 24 21.8 22 25.8C20 21.8 20 17.6 22 13.5Z"
            fill="#C9A45C"
          />
          <path
            d="M22 25.2C25 22.2 28.8 20.6 32 21.2C30 24.4 26.6 26.4 22 25.2Z"
            fill="#C9A45C"
            fillOpacity="0.82"
          />
          <path
            d="M22 25.2C19.2 22.2 15.2 20.6 12 21.2C14 24.4 17.4 26.4 22 25.2Z"
            fill="#C9A45C"
            fillOpacity="0.82"
          />
        </svg>

        <span className="font-telugu text-lg text-[#C9A45C]">
          {PEARL_THREAD_CONFIG.teluguMark}
        </span>

        <h2 className="mt-1 font-editorial text-[clamp(36px,6vw,64px)] leading-[1.02] tracking-[0.06em] uppercase text-[#F5EFE6]">
          {PEARL_THREAD_CONFIG.companyName}
        </h2>

        <span
          className="my-3.5 block h-px w-12 bg-[#C9A45C]/65"
          aria-hidden="true"
        />

        <p className="font-editorial text-xl sm:text-2xl italic text-[#F5EFE6]/88">
          {PEARL_THREAD_CONFIG.tagline}
        </p>
      </div>
    </div>
  );
}
