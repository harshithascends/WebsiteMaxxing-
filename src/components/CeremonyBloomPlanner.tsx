'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  BRAND,
  PLANNER_ADDONS,
  PLANNER_CEREMONIES,
  PLANNER_SPACES,
  buildWhatsAppUrl,
  type CeremonyId,
} from '@/data/ashvas';

interface CeremonyBloomPlannerProps {
  preselectedCeremony: CeremonyId | null;
  preselectNonce: number;
}

const QUICK_AREAS = ['Kompally', 'Alwal', 'Secunderabad', 'Jubilee Hills', 'Gachibowli'];

interface RosePalette {
  label: string;
  outerTop: string;
  outerMid: string;
  outerBase: string;
  midTop: string;
  midMid: string;
  midBase: string;
  innerTop: string;
  innerBase: string;
  stroke: string;
  glow: string;
}

const CEREMONY_PALETTES: Record<CeremonyId | 'default', RosePalette> = {
  default: {
    label: 'Champagne & Ivory Rose',
    outerTop: '#FFFDF8',
    outerMid: '#F3E3BE',
    outerBase: '#C59B38',
    midTop: '#FFFFFF',
    midMid: '#F8ECD0',
    midBase: '#D4AE52',
    innerTop: '#FFFDF9',
    innerBase: '#E5C470',
    stroke: '#B38828',
    glow: 'rgba(197, 155, 56, 0.28)',
  },
  cradle: {
    label: 'Pearl & Champagne Rose',
    outerTop: '#FFFDF9',
    outerMid: '#F5E7C6',
    outerBase: '#C59B38',
    midTop: '#FFFFFF',
    midMid: '#FBF2DC',
    midBase: '#D9B65B',
    innerTop: '#FFFFFF',
    innerBase: '#E9CB7D',
    stroke: '#AE8324',
    glow: 'rgba(205, 165, 68, 0.32)',
  },
  'baby-shower': {
    label: 'Bridal Blush & Gold Rose',
    outerTop: '#FFF9FA',
    outerMid: '#F7D9DF',
    outerBase: '#CFA06A',
    midTop: '#FFFDFD',
    midMid: '#FCE6EA',
    midBase: '#DEAC9D',
    innerTop: '#FFFFFF',
    innerBase: '#EBC2BC',
    stroke: '#BA8567',
    glow: 'rgba(226, 165, 174, 0.32)',
  },
  engagement: {
    label: 'Chandelier Gold Rose',
    outerTop: '#FFFDF6',
    outerMid: '#F2DDA0',
    outerBase: '#B58620',
    midTop: '#FFFDF9',
    midMid: '#F8E8BA',
    midBase: '#CFA13A',
    innerTop: '#FFFFFF',
    innerBase: '#E5BE5C',
    stroke: '#9B7016',
    glow: 'rgba(212, 168, 56, 0.34)',
  },
  birthday: {
    label: 'Sunlit Marigold & Ivory Rose',
    outerTop: '#FFFBF2',
    outerMid: '#F8DFB1',
    outerBase: '#CC9132',
    midTop: '#FFFDF8',
    midMid: '#FCE9C8',
    midBase: '#DFA74C',
    innerTop: '#FFFFFF',
    innerBase: '#ECC173',
    stroke: '#B37B20',
    glow: 'rgba(222, 164, 66, 0.32)',
  },
  'name-reveal': {
    label: 'Ivory Pearl & Gold Rose',
    outerTop: '#FFFFFF',
    outerMid: '#F4EBD7',
    outerBase: '#C49B42',
    midTop: '#FFFFFF',
    midMid: '#F9F3E5',
    midBase: '#D9B96A',
    innerTop: '#FFFFFF',
    innerBase: '#EBD391',
    stroke: '#AC842B',
    glow: 'rgba(198, 158, 66, 0.3)',
  },
  'grand-entry': {
    label: 'Radiant Gold Spark Rose',
    outerTop: '#FFFCEB',
    outerMid: '#F6DC8C',
    outerBase: '#BA871C',
    midTop: '#FFFDF4',
    midMid: '#FAE8AD',
    midBase: '#D4A130',
    innerTop: '#FFFFFF',
    innerBase: '#ECC864',
    stroke: '#966A12',
    glow: 'rgba(232, 188, 68, 0.38)',
  },
};

interface PollenMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

export function CeremonyBloomPlanner({
  preselectedCeremony,
  preselectNonce,
}: CeremonyBloomPlannerProps) {
  const [step, setStep] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [ceremonyId, setCeremonyId] = useState<CeremonyId | null>(null);
  const [hoverCeremony, setHoverCeremony] = useState<CeremonyId | null>(null);
  const [spaceId, setSpaceId] = useState<(typeof PLANNER_SPACES)[number]['id'] | null>(
    null
  );
  const [addons, setAddons] = useState<string[]>([]);
  const [eventDate, setEventDate] = useState('');
  const [locality, setLocality] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  // Interactive flower states
  const [hoveredPetal, setHoveredPetal] = useState<string | null>(null);
  const [pulseWave, setPulseWave] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const roseContainerRef = useRef<HTMLDivElement | null>(null);
  const leavesLayerRef = useRef<SVGGElement | null>(null);
  const outerLayerRef = useRef<SVGGElement | null>(null);
  const midLayerRef = useRef<SVGGElement | null>(null);
  const innerLayerRef = useRef<SVGGElement | null>(null);
  const pollenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnPollenRef = useRef<((x: number, y: number, count?: number) => void) | null>(
    null
  );

  // GSAP quickTo refs for silky 60fps multi-plane cursor parallax & 3D botanical tilt
  const quickRefs = useRef<{
    rx?: gsap.QuickToFunc;
    ry?: gsap.QuickToFunc;
    leafX?: gsap.QuickToFunc;
    leafY?: gsap.QuickToFunc;
    outerX?: gsap.QuickToFunc;
    outerY?: gsap.QuickToFunc;
    midX?: gsap.QuickToFunc;
    midY?: gsap.QuickToFunc;
    innerX?: gsap.QuickToFunc;
    innerY?: gsap.QuickToFunc;
  }>({});

  useEffect(() => {
    if (preselectedCeremony && preselectNonce > 0) {
      setCeremonyId(preselectedCeremony);
      setStep(guestName.trim() ? 3 : 1);
    }
  }, [preselectedCeremony, preselectNonce, guestName]);

  // Setup 60fps GSAP quickTo controllers for multi-plane living rose reaction
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!roseContainerRef.current) return;

    gsap.set(roseContainerRef.current, { transformPerspective: 850 });

    quickRefs.current = {
      rx: gsap.quickTo(roseContainerRef.current, 'rotationX', {
        duration: 0.55,
        ease: 'power3.out',
      }),
      ry: gsap.quickTo(roseContainerRef.current, 'rotationY', {
        duration: 0.55,
        ease: 'power3.out',
      }),
      leafX: leavesLayerRef.current
        ? gsap.quickTo(leavesLayerRef.current, 'x', { duration: 0.65, ease: 'power3.out' })
        : undefined,
      leafY: leavesLayerRef.current
        ? gsap.quickTo(leavesLayerRef.current, 'y', { duration: 0.65, ease: 'power3.out' })
        : undefined,
      outerX: outerLayerRef.current
        ? gsap.quickTo(outerLayerRef.current, 'x', { duration: 0.55, ease: 'power3.out' })
        : undefined,
      outerY: outerLayerRef.current
        ? gsap.quickTo(outerLayerRef.current, 'y', { duration: 0.55, ease: 'power3.out' })
        : undefined,
      midX: midLayerRef.current
        ? gsap.quickTo(midLayerRef.current, 'x', { duration: 0.45, ease: 'power3.out' })
        : undefined,
      midY: midLayerRef.current
        ? gsap.quickTo(midLayerRef.current, 'y', { duration: 0.45, ease: 'power3.out' })
        : undefined,
      innerX: innerLayerRef.current
        ? gsap.quickTo(innerLayerRef.current, 'x', { duration: 0.35, ease: 'power3.out' })
        : undefined,
      innerY: innerLayerRef.current
        ? gsap.quickTo(innerLayerRef.current, 'y', { duration: 0.35, ease: 'power3.out' })
        : undefined,
    };
  }, []);

  // Subtle interactive golden pollen spark canvas layered behind/around the rose
  useEffect(() => {
    const canvas = pollenCanvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    const motes: PollenMote[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    spawnPollenRef.current = (x: number, y: number, count = 4) => {
      for (let i = 0; i < count; i++) {
        if (motes.length > 75) motes.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.35 + Math.random() * 1.15;
        motes.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          alpha: 0.85,
          size: 1.3 + Math.random() * 1.8,
        });
      }
      // Wake the loop only when there are sparkles to draw
      if (!rafId) rafId = window.requestAnimationFrame(loop);
    };

    const drawStar = (x: number, y: number, r: number, a: number) => {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#C59B38';
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.1);
      ctx.lineTo(x + r * 0.5, y - r * 0.5);
      ctx.lineTo(x + r * 2.1, y);
      ctx.lineTo(x + r * 0.5, y + r * 0.5);
      ctx.lineTo(x, y + r * 2.1);
      ctx.lineTo(x - r * 0.5, y + r * 0.5);
      ctx.lineTo(x - r * 2.1, y);
      ctx.lineTo(x - r * 0.5, y - r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        m.vy -= 0.008; // light upward golden drift
        m.alpha *= 0.96;
        if (m.alpha < 0.03) {
          motes.splice(i, 1);
          continue;
        }
        drawStar(m.x, m.y, m.size, m.alpha);
      }
      // Sleep once every sparkle has faded; spawnPollen wakes it again
      rafId = motes.length ? window.requestAnimationFrame(loop) : 0;
    };

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      spawnPollenRef.current = null;
    };
  }, []);

  // Trigger a celebratory pollen burst whenever step advances or user clicks the rose
  const triggerBloomBurst = useCallback((intensity = 10) => {
    setPulseWave((w) => w + 1);
    const canvas = pollenCanvasRef.current;
    if (!canvas || !spawnPollenRef.current) return;
    const rect = canvas.getBoundingClientRect();
    spawnPollenRef.current(rect.width * 0.5, rect.height * 0.5, intensity);
  }, []);

  useEffect(() => {
    triggerBloomBurst(step === 6 ? 22 : 10);
  }, [step, triggerBloomBurst]);

  // Cursor interaction on the flower stage
  const lastPollenTimeRef = useRef(0);
  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    // Multi-plane botanical parallax: inner heart leans most, leaves counter-shift subtly
    quickRefs.current.rx?.(-ny * 18);
    quickRefs.current.ry?.(nx * 18);
    quickRefs.current.leafX?.(-nx * 10);
    quickRefs.current.leafY?.(-ny * 10);
    quickRefs.current.outerX?.(nx * 5);
    quickRefs.current.outerY?.(ny * 5);
    quickRefs.current.midX?.(nx * 10);
    quickRefs.current.midY?.(ny * 10);
    quickRefs.current.innerX?.(nx * 16);
    quickRefs.current.innerY?.(ny * 16);

    // Emit gentle golden pollen sparkles along cursor brush
    const now = performance.now();
    if (now - lastPollenTimeRef.current > 85) {
      lastPollenTimeRef.current = now;
      spawnPollenRef.current?.(x, y, 2);
    }
  };

  const handleStagePointerLeave = () => {
    setHoveredPetal(null);
    quickRefs.current.rx?.(0);
    quickRefs.current.ry?.(0);
    quickRefs.current.leafX?.(0);
    quickRefs.current.leafY?.(0);
    quickRefs.current.outerX?.(0);
    quickRefs.current.outerY?.(0);
    quickRefs.current.midX?.(0);
    quickRefs.current.midY?.(0);
    quickRefs.current.innerX?.(0);
    quickRefs.current.innerY?.(0);
  };

  const firstName = guestName.trim().split(/\s+/)[0] || '';
  const selectedCeremony = PLANNER_CEREMONIES.find((c) => c.id === ceremonyId);
  const selectedSpace = PLANNER_SPACES.find((s) => s.id === spaceId);

  // Live palette responds immediately when hovering OR selecting a ceremony!
  const activePaletteKey: CeremonyId | 'default' =
    hoverCeremony ?? ceremonyId ?? 'default';
  const palette = CEREMONY_PALETTES[activePaletteKey];

  // Continuous bloom openness (0.34 bud -> 1.0 full royal rose bloom) driven by step & inputs
  const bloomLevel = useMemo(() => {
    let score = 0.28;
    if (guestName.trim().length > 0) score += Math.min(0.12, guestName.trim().length * 0.02);
    if (step >= 2) score += 0.1;
    if (ceremonyId) score += 0.14;
    if (spaceId) score += 0.12;
    if (addons.length > 0) score += Math.min(0.14, addons.length * 0.04);
    if (eventDate || locality.trim()) score += 0.08;
    if (step === 6) score = 1;
    return Math.min(1, score);
  }, [guestName, step, ceremonyId, spaceId, addons.length, eventDate, locality]);

  const bloomPercent = Math.round(bloomLevel * 100);

  const formattedBrief = useMemo(() => {
    const lines = [
      'Hello Ashvas Events — Ceremony Brief:',
      `• Name: ${guestName.trim() || 'Family Inquiry'}`,
      `• Ceremony: ${selectedCeremony?.label ?? 'Custom Celebration'}`,
      `• Space: ${selectedSpace?.label ?? 'To be confirmed'}`,
      `• Touches: ${addons.length ? addons.join(', ') : 'Open to suggestions'}`,
      `• Date: ${eventDate || 'Upcoming / Flexible'}`,
      `• Area: ${locality.trim() || 'Hyderabad'}`,
    ];
    if (notes.trim()) lines.push(`• Notes: ${notes.trim()}`);
    lines.push('', 'Could you share availability and custom styling options?');
    return lines.join('\n');
  }, [guestName, selectedCeremony, selectedSpace, addons, eventDate, locality, notes]);

  const toggleAddon = (a: string) => {
    setAddons((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
    triggerBloomBurst(7);
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  // Compute physical petal expansion for each tier based on bloomLevel
  const leafScale = 0.62 + bloomLevel * 0.42;
  const outerSpread = 8 + bloomLevel * 24;
  const midSpread = 4 + bloomLevel * 15;
  const innerSpread = 1 + bloomLevel * 7;

  return (
    <section
      id="planner"
      className="relative overflow-hidden bg-[#FAF7F0] py-16 sm:py-22 text-[#171410] border-t border-[rgba(197,155,56,0.26)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[18%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(235,208,124,0.32)_0%,rgba(235,208,124,0)_68%)]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-6 sm:mb-10 border-b border-[rgba(197,155,56,0.24)]">
          <div>
            <h2 className="font-editorial text-[clamp(34px,4.5vw,54px)] leading-[0.98] tracking-[-0.03em] text-[#171410]">
              Plan your <span className="italic text-[#C59B38]">function</span>
            </h2>
            <p lang="te" className="mt-3 text-[15px] text-[#96701D]" style={{ fontFamily: 'var(--font-telugu), var(--font-sans), sans-serif' }}>
              మీ వేడుక వివరాలు చెప్పండి, మేము అలంకరిస్తాము.
            </p>
          </div>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-[#766D60]">
            Six quick taps. The rose blooms as you go, and your plan opens on WhatsApp
            ready to send. No forms, no waiting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Interactive Multi-Layered Sculpted Champagne Garden Rose */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                spawnPollenRef.current?.(
                  e.clientX - rect.left,
                  e.clientY - rect.top,
                  14
                );
                setPulseWave((w) => w + 1);
              }}
              className="relative w-full max-w-[340px] sm:max-w-[470px] lg:max-w-[560px] aspect-square flex items-center justify-center cursor-pointer select-none"
            >
              {/* Soft Ambient Botanical Glow that shifts with hovered ceremony */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full transition-all duration-700"
                style={{
                  background: `radial-gradient(circle, ${palette.glow} 0%, transparent 70%)`,
                  transform: `scale(${0.86 + bloomLevel * 0.2})`,
                }}
              />

              {/* Live Golden Pollen Canvas */}
              <canvas
                ref={pollenCanvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              />

              {/* 3D-Tilting Interactive Sculpted Garden Rose SVG */}
              <div
                ref={roseContainerRef}
                className="relative z-10 h-full w-full will-change-transform"
              >
                <svg
                  viewBox="0 0 440 440"
                  className="h-full w-full overflow-visible"
                  role="img"
                  aria-label={`Interactive ${palette.label} at ${bloomPercent}% bloom`}
                >
                  <defs>
                    <linearGradient id="roseOuter" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor={palette.outerTop} />
                      <stop offset="56%" stopColor={palette.outerMid} />
                      <stop offset="100%" stopColor={palette.outerBase} />
                    </linearGradient>
                    <linearGradient id="roseMid" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor={palette.midTop} />
                      <stop offset="58%" stopColor={palette.midMid} />
                      <stop offset="100%" stopColor={palette.midBase} />
                    </linearGradient>
                    <linearGradient id="roseInner" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor={palette.innerTop} />
                      <stop offset="100%" stopColor={palette.innerBase} />
                    </linearGradient>
                    <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E6C97A" />
                      <stop offset="55%" stopColor="#C59B38" />
                      <stop offset="100%" stopColor="#8E6819" />
                    </linearGradient>
                    <radialGradient id="roseHeart" cx="42%" cy="38%" r="62%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="52%" stopColor="#FAF0D7" />
                      <stop offset="100%" stopColor="#C99E38" />
                    </radialGradient>
                    <filter id="roseDrop" x="-15%" y="-15%" width="130%" height="130%">
                      <feDropShadow
                        dx="0"
                        dy="6"
                        stdDeviation="7"
                        floodColor="#8E6819"
                        floodOpacity="0.16"
                      />
                    </filter>
                  </defs>

                  {/* Subtle architectural gold halo ring */}
                  <circle
                    cx="220"
                    cy="220"
                    r={164 + bloomLevel * 22}
                    fill="none"
                    stroke="#C59B38"
                    strokeOpacity="0.24"
                    strokeDasharray="2 7"
                    style={{ transition: 'r 0.65s ease' }}
                  />

                  {/* LAYER 1: 4 Delicate Gold-Veined Botanical Leaves */}
                  <g ref={leavesLayerRef} filter="url(#roseDrop)">
                    {[42, 132, 222, 312].map((deg, idx) => {
                      const leafKey = `leaf-${idx}`;
                      const isHov = hoveredPetal === leafKey;
                      return (
                        <g
                          key={leafKey}
                          transform={`rotate(${deg} 220 220)`}
                          onPointerEnter={() => setHoveredPetal(leafKey)}
                          onPointerLeave={() => setHoveredPetal(null)}
                        >
                          <g
                            style={{
                              transformOrigin: '220px 220px',
                              transform: `translateY(${-(outerSpread + 12)}px) scale(${
                                leafScale * (isHov ? 1.12 : 1)
                              })`,
                              transition:
                                'transform 0.65s cubic-bezier(0.22, 1.32, 0.36, 1)',
                            }}
                          >
                            <path
                              d="M220 42 C244 74 246 116 220 148 C194 116 196 74 220 42 Z"
                              fill="url(#goldLeaf)"
                              fillOpacity={0.28 + bloomLevel * 0.32}
                              stroke="#B38828"
                              strokeOpacity="0.55"
                              strokeWidth="1"
                            />
                            <path
                              d="M220 54 L220 140"
                              stroke="#FFF7DE"
                              strokeOpacity="0.55"
                              strokeWidth="0.9"
                            />
                          </g>
                        </g>
                      );
                    })}
                  </g>

                  {/* LAYER 2: 6 Lush Scalloped Outer Guard Rose Petals */}
                  <g ref={outerLayerRef} filter="url(#roseDrop)">
                    {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
                      const key = `outer-${idx}`;
                      const isHov = hoveredPetal === key;
                      const isNeighbor =
                        hoveredPetal === `outer-${(idx + 1) % 6}` ||
                        hoveredPetal === `outer-${(idx + 5) % 6}`;
                      const extraPush = isHov ? -18 : isNeighbor ? -6 : 0;
                      const petalScale =
                        (0.76 + bloomLevel * 0.28) * (isHov ? 1.09 : isNeighbor ? 1.03 : 1);
                      const rotOffset = isHov ? 4 : isNeighbor ? -2 : 0;

                      return (
                        <g
                          key={key}
                          transform={`rotate(${deg + bloomLevel * 12} 220 220)`}
                          onPointerEnter={(e) => {
                            setHoveredPetal(key);
                            const rect = stageRef.current?.getBoundingClientRect();
                            if (rect) {
                              spawnPollenRef.current?.(
                                e.clientX - rect.left,
                                e.clientY - rect.top,
                                5
                              );
                            }
                          }}
                          onPointerLeave={() => setHoveredPetal(null)}
                        >
                          <g
                            style={{
                              transformOrigin: '220px 220px',
                              transform: `translateY(${-(outerSpread) + extraPush}px) rotate(${rotOffset}deg) scale(${petalScale})`,
                              transition:
                                'transform 0.55s cubic-bezier(0.22, 1.35, 0.36, 1)',
                            }}
                          >
                            {/* Wide cupped garden-rose guard petal with soft heart-dip top */}
                            <path
                              d="M220 220 C166 200 144 134 166 88 C184 56 206 58 220 72 C234 58 256 56 274 88 C296 134 274 200 220 220 Z"
                              fill="url(#roseOuter)"
                              stroke={palette.stroke}
                              strokeOpacity={isHov ? 0.9 : 0.45}
                              strokeWidth={isHov ? 1.5 : 1}
                              style={{ transition: 'fill 0.5s ease, stroke 0.3s ease' }}
                            />
                            {/* Delicate sunlit silk crease */}
                            <path
                              d="M220 82 C214 126 216 168 220 205"
                              stroke="#FFFFFF"
                              strokeOpacity={isHov ? 0.65 : 0.32}
                              strokeWidth="1.2"
                              fill="none"
                            />
                          </g>
                        </g>
                      );
                    })}
                  </g>

                  {/* LAYER 3: 6 Cupped Mid-Tier Garden Rose Petals */}
                  <g ref={midLayerRef}>
                    {[30, 90, 150, 210, 270, 330].map((deg, idx) => {
                      const key = `mid-${idx}`;
                      const isHov = hoveredPetal === key;
                      const extraPush = isHov ? -14 : 0;
                      const petalScale =
                        (0.68 + bloomLevel * 0.32) * (isHov ? 1.11 : 1);

                      return (
                        <g
                          key={key}
                          transform={`rotate(${deg - bloomLevel * 10} 220 220)`}
                          onPointerEnter={(e) => {
                            setHoveredPetal(key);
                            const rect = stageRef.current?.getBoundingClientRect();
                            if (rect) {
                              spawnPollenRef.current?.(
                                e.clientX - rect.left,
                                e.clientY - rect.top,
                                5
                              );
                            }
                          }}
                          onPointerLeave={() => setHoveredPetal(null)}
                        >
                          <g
                            style={{
                              transformOrigin: '220px 220px',
                              transform: `translateY(${-(midSpread) + extraPush}px) scale(${petalScale})`,
                              transition:
                                'transform 0.5s cubic-bezier(0.22, 1.38, 0.36, 1)',
                            }}
                          >
                            <path
                              d="M220 220 C178 202 162 150 180 112 C194 86 212 88 220 98 C228 88 246 86 260 112 C278 150 262 202 220 220 Z"
                              fill="url(#roseMid)"
                              stroke={palette.stroke}
                              strokeOpacity={isHov ? 0.88 : 0.42}
                              strokeWidth={isHov ? 1.4 : 1}
                              style={{ transition: 'fill 0.5s ease, stroke 0.3s ease' }}
                            />
                          </g>
                        </g>
                      );
                    })}
                  </g>

                  {/* LAYER 4: 6 Velvety Swirling Inner Rose Heart Petals + Golden Stamens */}
                  <g ref={innerLayerRef}>
                    {[15, 75, 135, 195, 255, 315].map((deg, idx) => {
                      const key = `inner-${idx}`;
                      const isHov = hoveredPetal === key;
                      const petalScale = (0.64 + bloomLevel * 0.36) * (isHov ? 1.14 : 1);
                      return (
                        <g
                          key={key}
                          transform={`rotate(${deg + bloomLevel * 18} 220 220)`}
                          onPointerEnter={() => setHoveredPetal(key)}
                          onPointerLeave={() => setHoveredPetal(null)}
                        >
                          <g
                            style={{
                              transformOrigin: '220px 220px',
                              transform: `translateY(${-(innerSpread) - (isHov ? 8 : 0)}px) scale(${petalScale})`,
                              transition:
                                'transform 0.45s cubic-bezier(0.22, 1.38, 0.36, 1)',
                            }}
                          >
                            <path
                              d="M220 220 C192 206 184 166 198 140 C208 122 232 122 242 140 C256 166 248 206 220 220 Z"
                              fill="url(#roseInner)"
                              stroke={palette.stroke}
                              strokeOpacity={isHov ? 0.9 : 0.5}
                              strokeWidth="1"
                            />
                          </g>
                        </g>
                      );
                    })}

                    {/* Golden Stamen Ring (Grows & Shimmers as Add-Ons / Steps Increase) */}
                    {Array.from({ length: 12 }).map((_, i) => {
                      const rad = (i * 30 * Math.PI) / 180;
                      const dist = 34 + bloomLevel * 14;
                      const sx = 220 + Math.cos(rad) * dist;
                      const sy = 220 + Math.sin(rad) * dist;
                      const active = i < 4 + addons.length + step;
                      return (
                        <circle
                          key={`stamen-${i}`}
                          cx={sx}
                          cy={sy}
                          r={active ? 2.8 : 1.6}
                          fill={active ? '#C59B38' : '#E3CE93'}
                          fillOpacity={active ? 0.95 : 0.45}
                          style={{ transition: 'all 0.5s ease' }}
                        />
                      );
                    })}

                    {/* Sculpted Pearl-Ivory & Gold Center Medallion */}
                    <circle
                      cx="220"
                      cy="220"
                      r="46"
                      fill="url(#roseHeart)"
                      stroke="#C59B38"
                      strokeWidth="1.35"
                    />
                    <text
                      x="220"
                      y="212"
                      textAnchor="middle"
                      fill="#8C6516"
                      style={{ fontSize: '10px', letterSpacing: '0.18em', fontWeight: 600 }}
                    >
                      {step === 6 ? 'BLOOMED' : `STEP 0${step}`}
                    </text>
                    <text
                      x="220"
                      y="236"
                      textAnchor="middle"
                      fill="#171410"
                      className="font-editorial"
                      style={{ fontSize: '22px' }}
                    >
                      {bloomPercent}%
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Live Botanical Status & Interactive Hint */}
            <div className="mt-2 space-y-2.5">
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setStep(n)}
                    aria-label={`Step ${n}`}
                    className={`h-1.5 transition-all cursor-pointer ${
                      n === step
                        ? 'w-7 bg-[#C59B38]'
                        : n < step
                          ? 'w-3 bg-[#C59B38]/55'
                          : 'w-2 bg-[#C59B38]/20'
                    }`}
                  />
                ))}
              </div>
              <p
                key={`${palette.label}-${pulseWave > 0 ? 'live' : 'init'}`}
                className="text-[11px] uppercase tracking-[0.16em] text-[#96701D]"
              >
                {palette.label} · Hover petals to bloom
              </p>
            </div>
          </div>

          {/* Right: Crisp Pure-White & Gold 6-Step Wizard Card */}
          <div className="relative lg:col-span-6 overflow-hidden rounded-[22px] border border-[rgba(197,155,56,0.38)] bg-white p-6 pt-8 sm:p-10 sm:pt-12 shadow-[0_30px_70px_rgba(150,112,29,0.14)]">
            {/* Step progress along the top edge */}
            <div className="absolute inset-x-0 top-0 h-[4px] bg-[rgba(197,155,56,0.14)]" aria-hidden="true">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#A6791A] via-[#EBD07C] to-[#C59B38] transition-transform duration-700"
                style={{ transform: `scaleX(${step / 6})` }}
              />
            </div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C59B38] mb-2">
              Ceremony Bloom Planner · 0{step} / 06
            </p>

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  First, what should we call you?
                </h2>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setStep(2);
                  }}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full border-b border-[rgba(197,155,56,0.45)] bg-transparent py-3 text-lg text-[#171410] placeholder:text-[#766D60]/60 focus:border-[#96701D] focus:outline-none"
                />
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs uppercase tracking-[0.14em] text-[#766D60] hover:text-[#171410] cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C59B38] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  {firstName
                    ? `What are we celebrating, ${firstName}?`
                    : 'What are we celebrating?'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PLANNER_CEREMONIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onMouseEnter={() => setHoverCeremony(c.id)}
                      onMouseLeave={() => setHoverCeremony(null)}
                      onFocus={() => setHoverCeremony(c.id)}
                      onBlur={() => setHoverCeremony(null)}
                      onClick={() => {
                        setCeremonyId(c.id);
                        setHoverCeremony(null);
                        setStep(3);
                      }}
                      className={`border p-3.5 text-left transition-all cursor-pointer ${
                        ceremonyId === c.id
                          ? 'border-[#C59B38] bg-[#FAF7F0]'
                          : 'border-[rgba(197,155,56,0.28)] hover:border-[#C59B38] hover:bg-[#FAF7F0]/60 hover:-translate-y-0.5'
                      }`}
                    >
                      <span className="block font-editorial text-2xl text-[#171410]">
                        {c.label}
                      </span>
                      <span className="text-[11px] text-[#766D60]">{c.sub}</span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#766D60] hover:text-[#171410] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-medium uppercase tracking-[0.12em] text-[#96701D] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  Where is the ceremony hosted?
                </h2>
                <div className="space-y-2.5">
                  {PLANNER_SPACES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSpaceId(s.id);
                        setStep(4);
                      }}
                      className={`w-full border p-3.5 text-left transition-all cursor-pointer ${
                        spaceId === s.id
                          ? 'border-[#C59B38] bg-[#FAF7F0]'
                          : 'border-[rgba(197,155,56,0.28)] hover:border-[#C59B38] hover:bg-[#FAF7F0]/60 hover:-translate-y-0.5'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#171410]">
                        {s.label}
                      </span>
                      <span className="text-xs text-[#766D60]">{s.note}</span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#766D60] hover:text-[#171410] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="text-xs font-medium uppercase tracking-[0.12em] text-[#96701D] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  Select any signature touches
                </h2>
                <div className="flex flex-wrap gap-2">
                  {PLANNER_ADDONS.map((a) => {
                    const active = addons.includes(a);
                    return (
                      <button
                        key={a}
                        type="button"
                        onClick={() => toggleAddon(a)}
                        className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs transition-all cursor-pointer ${
                          active
                            ? 'border-[#C59B38] bg-[#C59B38] text-white font-medium'
                            : 'border-[rgba(197,155,56,0.34)] text-[#433C33] hover:border-[#C59B38] hover:-translate-y-0.5'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        {a}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#766D60] hover:text-[#171410] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C59B38] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] cursor-pointer"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  Date &amp; Hyderabad neighborhood
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    aria-label="Ceremony date"
                    className="border-b border-[rgba(197,155,56,0.45)] bg-transparent py-2.5 text-sm text-[#171410] focus:border-[#96701D] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="Area (e.g., Kompally, Jubilee Hills)"
                    aria-label="Hyderabad area"
                    className="border-b border-[rgba(197,155,56,0.45)] bg-transparent py-2.5 text-sm text-[#171410] placeholder:text-[#766D60]/65 focus:border-[#96701D] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => {
                        setLocality(area);
                        triggerBloomBurst(6);
                      }}
                      className={`border px-3 py-1 text-[11px] transition-colors cursor-pointer ${
                        locality === area
                          ? 'border-[#C59B38] bg-[#FAF7F0] text-[#96701D] font-medium'
                          : 'border-[rgba(197,155,56,0.28)] text-[#766D60] hover:text-[#171410]'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#766D60] hover:text-[#171410] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C59B38] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] cursor-pointer"
                  >
                    Complete Brief <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
                  {firstName ? `${firstName}'s brief is ready.` : 'Your brief is ready.'}
                </h2>
                <div className="border border-[rgba(197,155,56,0.3)] bg-[#FAF7F0] p-4 text-xs sm:text-[13px] space-y-1.5 text-[#433C33]">
                  <p>
                    <span className="text-[#96701D] font-medium">Ceremony:</span>{' '}
                    {selectedCeremony?.label ?? 'Custom Celebration'} ·{' '}
                    {selectedSpace?.label ?? 'Space TBD'}
                  </p>
                  <p>
                    <span className="text-[#96701D] font-medium">When &amp; Where:</span>{' '}
                    {eventDate || 'Flexible'} · {locality.trim() || 'Hyderabad'}
                  </p>
                  {addons.length > 0 && (
                    <p>
                      <span className="text-[#96701D] font-medium">Touches:</span>{' '}
                      {addons.join(', ')}
                    </p>
                  )}
                </div>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional note (color palette, muhurtham time...)"
                  aria-label="Optional note"
                  className="w-full border-b border-[rgba(197,155,56,0.4)] bg-transparent py-2 text-sm text-[#171410] placeholder:text-[#766D60]/60 focus:border-[#96701D] focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl(formattedBrief)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1FAF54] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_26px_rgba(31,175,84,0.3)] hover:bg-[#178A42] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(197,155,56,0.45)] px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#171410] hover:border-[#C59B38] hover:text-[#96701D] cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#C59B38]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#C59B38]" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setGuestName('');
                      setCeremonyId(null);
                      setHoverCeremony(null);
                      setSpaceId(null);
                      setAddons([]);
                      setEventDate('');
                      setLocality('');
                      setNotes('');
                    }}
                    className="ml-auto inline-flex items-center gap-1 text-xs text-[#766D60] hover:text-[#96701D] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
                <p className="text-[11px] text-[#766D60]">
                  Sends directly to {BRAND.phoneDisplay} for a transparent custom quote.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
