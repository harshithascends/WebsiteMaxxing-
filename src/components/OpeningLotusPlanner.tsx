import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  BRAND,
  PLANNER_ADDONS,
  PLANNER_CEREMONIES,
  PLANNER_SPACES,
  buildWhatsAppUrl,
  type CeremonyId,
} from '../data/ashvas';
import { useReveal } from '../hooks/useReveal';

interface OpeningLotusPlannerProps {
  preselectedCeremony: CeremonyId | null;
  preselectNonce: number;
}

const TOTAL_STEPS = 6;
const QUICK_LOCALITIES = [
  'Kompally',
  'Alwal / Machabollaram',
  'Secunderabad',
  'Jubilee Hills',
  'Gachibowli',
  'Kondapur',
  'Miyapur',
];

export function OpeningLotusPlanner({
  preselectedCeremony,
  preselectNonce,
}: OpeningLotusPlannerProps) {
  const sectionReveal = useReveal<HTMLElement>(0.08);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [step, setStep] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [ceremonyId, setCeremonyId] = useState<CeremonyId | null>(null);
  const [spaceId, setSpaceId] = useState<(typeof PLANNER_SPACES)[number]['id'] | null>(
    null
  );
  const [addons, setAddons] = useState<string[]>([]);
  const [eventDate, setEventDate] = useState('');
  const [locality, setLocality] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync if visitor clicked "Plan in Lotus Wizard" on a service card
  useEffect(() => {
    if (preselectedCeremony && preselectNonce > 0) {
      setCeremonyId(preselectedCeremony);
      setStep(guestName.trim() ? 3 : 1);
    }
  }, [preselectedCeremony, preselectNonce]);

  // Subtle ambient golden pollen / jasmine spark canvas (respects reduced motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Spark {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
      warm: boolean;
    }

    let sparks: Spark[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(44, Math.max(18, Math.floor(width / 32)));
      sparks = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.14 - Math.random() * 0.25,
        alpha: 0.16 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.3,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0018 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(230, 207, 163, ${(s.alpha * twinkle).toFixed(3)})`
          : `rgba(217, 136, 151, ${(s.alpha * twinkle * 0.85).toFixed(3)})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const firstName = guestName.trim().split(/\s+/)[0] || '';
  const selectedCeremony = PLANNER_CEREMONIES.find((c) => c.id === ceremonyId);
  const selectedSpace = PLANNER_SPACES.find((s) => s.id === spaceId);

  // Calculate how many of the 16 petals are illuminated (progressive bloom)
  const litPetalsCount = useMemo(() => {
    let count = 2; // Inner heart glow starts softly lit
    if (guestName.trim().length > 0 || step >= 2) count += 2;
    if (ceremonyId) count += 3;
    if (spaceId) count += 3;
    if (addons.length > 0 || step >= 5) count += 2;
    if (eventDate || locality.trim().length > 0 || step >= 6) count += 2;
    if (step === 6) count = 16; // Full bloom on final brief!
    return Math.min(16, count);
  }, [guestName, step, ceremonyId, spaceId, addons.length, eventDate, locality]);

  const toggleAddon = (label: string) => {
    setAddons((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const formattedBrief = useMemo(() => {
    const lines = [
      'Hello Ashvas Events! Here is my ceremony brief from the Opening Lotus Planner:',
      '',
      `• Name: ${guestName.trim() || 'Family Inquiry'}`,
      `• Ceremony: ${selectedCeremony ? `${selectedCeremony.label} (${selectedCeremony.sub})` : 'To be decided'}`,
      `• Venue / Space: ${selectedSpace ? selectedSpace.label : 'To be confirmed'}`,
      `• Preferred Touches: ${addons.length > 0 ? addons.join(', ') : 'Open to recommendations'}`,
      `• Muhurtham / Date: ${eventDate || 'Flexible / Upcoming'}`,
      `• Hyderabad Area: ${locality.trim() || 'Hyderabad'}`,
    ];
    if (notes.trim()) {
      lines.push(`• Extra Notes: ${notes.trim()}`);
    }
    lines.push('', 'Could you share availability and custom styling options for this setup?');
    return lines.join('\n');
  }, [guestName, selectedCeremony, selectedSpace, addons, eventDate, locality, notes]);

  const studioInsight = useMemo(() => {
    if (spaceId === 'home-8ft') {
      return 'Compact 8ft apartment sizing: our crew frames your backdrop cleanly with zero wall/floor damage and finishes fresh floral setup ~2–3 hours ahead of your muhurtham.';
    }
    if (spaceId === 'banquet') {
      return 'Grand banquet staging: ideal for full crescent floral arches, crystal chandeliers, silver jhula cradles, opening lotus/shell reveals, and indoor-safe cold pyro + low fog.';
    }
    if (spaceId === 'home-large') {
      return 'Independent residence / terrace fit: we custom-scale 10–14ft fresh floral frames with warm evening uplighting and draped brass accents.';
    }
    return 'Flexible planning: share your tentative date and our Machabollaram studio will suggest both 8ft home and banquet hall concepts tailored to your ceremony.';
  }, [spaceId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleReset = () => {
    setStep(1);
    setGuestName('');
    setCeremonyId(null);
    setSpaceId(null);
    setAddons([]);
    setEventDate('');
    setLocality('');
    setNotes('');
  };

  const isBloomed = sectionReveal.visible;

  return (
    <section
      id="planner"
      ref={sectionReveal.ref}
      className="relative overflow-hidden bg-obsidian py-22 sm:py-30 text-alabaster"
    >
      {/* Subtle Radial Warm Botanical Glow + Floating Sparkle Canvas */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 25% 52%, rgba(196,155,84,0.14) 0%, rgba(194,107,122,0.06) 42%, transparent 74%)',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-alabaster/12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="font-telugu text-[17px] text-champagne-light">
                శుభకార్యం · Opening Lotus Planner
              </span>
              <span className="h-3 w-px bg-alabaster/25" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-alabaster/70">
                03 · Interactive Brief
              </span>
            </div>
            <h2 className="font-display text-[clamp(38px,5vw,66px)] leading-[1.02] text-alabaster">
              Watch Your Ceremony{' '}
              <span className="italic text-champagne-light">Bloom Petal by Petal.</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-alabaster/72">
            Inspired by our signature Opening Lotus name reveals—answer six quick
            questions to build a tailored brief and send it straight to our studio on
            WhatsApp for a custom quote.
          </p>
        </div>

        {/* Main 2-Column Sanctuary: Animated 16-Petal Lotus + 6-Step Wizard */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Multi-Layer 16-Petal Opening SVG Lotus */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              className={`relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[430px] aspect-square flex items-center justify-center ${
                isBloomed ? 'lotus-bloomed' : 'lotus-closed'
              }`}
            >
              <svg
                viewBox="0 0 520 520"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label={`Interactive 16-petal opening lotus with ${litPetalsCount} of 16 petals illuminated`}
              >
                <defs>
                  <radialGradient id="lotusCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E6CFA3" stopOpacity="0.6" />
                    <stop offset="45%" stopColor="#C26B7A" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#161311" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="outerPetalIdle" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#3B312A" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#1D1815" stopOpacity="0.96" />
                  </linearGradient>
                  <linearGradient id="outerPetalLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#F4DFB8" />
                    <stop offset="55%" stopColor="#C49B54" />
                    <stop offset="100%" stopColor="#7C5725" />
                  </linearGradient>
                  <linearGradient id="innerPetalIdle" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#4A3B34" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#251E1A" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="innerPetalLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFF6E8" />
                    <stop offset="48%" stopColor="#E4A8B2" />
                    <stop offset="100%" stopColor="#9A5363" />
                  </linearGradient>
                  <radialGradient id="stamenGold" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#FFF7E2" />
                    <stop offset="55%" stopColor="#E6CFA3" />
                    <stop offset="100%" stopColor="#A27834" />
                  </radialGradient>
                </defs>

                {/* Ambient Halo */}
                <circle
                  cx="260"
                  cy="260"
                  r="238"
                  fill="url(#lotusCoreGlow)"
                  className="lotus-halo"
                />

                {/* Architectural Gold Jali Outer Rings */}
                <circle
                  cx="260"
                  cy="260"
                  r="236"
                  fill="none"
                  stroke="#E6CFA3"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="212"
                  fill="none"
                  stroke="#C49B54"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />

                {/* Rotating Botanical Lotus Layers */}
                <g className="lotus-turn">
                  {/* 8 Outer Gold-Edged Petals (Indices 8..15) */}
                  {Array.from({ length: 8 }).map((_, i) => {
                    const angle = i * 45;
                    const petalRank = i * 2 + 2; // Interleaved illumination
                    const lit = litPetalsCount >= petalRank;
                    const scale = isBloomed ? (lit ? 1.03 : 0.96) : 0.34;
                    const closedRotate = isBloomed ? 0 : -28;
                    return (
                      <g
                        key={`outer-${i}`}
                        className="lotus-petal-group"
                        style={{
                          transform: `rotate(${angle + closedRotate}deg) scale(${scale})`,
                          transitionDelay: `${i * 55}ms`,
                        }}
                      >
                        <path
                          d="M260 44 C294 98 308 164 260 248 C212 164 226 98 260 44 Z"
                          fill={lit ? 'url(#outerPetalLit)' : 'url(#outerPetalIdle)'}
                          stroke={lit ? '#FFF2D6' : '#C49B54'}
                          strokeOpacity={lit ? 0.92 : 0.36}
                          strokeWidth={lit ? 1.5 : 1}
                          className="lotus-petal-shape"
                        />
                        {/* Delicate center vein */}
                        <path
                          d="M260 66 L260 226"
                          stroke={lit ? '#FFF7E5' : '#C49B54'}
                          strokeOpacity={lit ? 0.45 : 0.16}
                          strokeWidth="0.9"
                        />
                      </g>
                    );
                  })}

                  {/* 8 Inner Rose-and-Ivory Petals (Offset 22.5deg) */}
                  {Array.from({ length: 8 }).map((_, i) => {
                    const angle = i * 45 + 22.5;
                    const petalRank = i * 2 + 1;
                    const lit = litPetalsCount >= petalRank;
                    const scale = isBloomed ? (lit ? 1 : 0.92) : 0.25;
                    const closedRotate = isBloomed ? 0 : 22;
                    return (
                      <g
                        key={`inner-${i}`}
                        className="lotus-petal-group"
                        style={{
                          transform: `rotate(${angle + closedRotate}deg) scale(${scale})`,
                          transitionDelay: `${180 + i * 50}ms`,
                        }}
                      >
                        <path
                          d="M260 94 C286 138 294 188 260 250 C226 188 234 138 260 94 Z"
                          fill={lit ? 'url(#innerPetalLit)' : 'url(#innerPetalIdle)'}
                          stroke={lit ? '#FFF7EE' : '#E6CFA3'}
                          strokeOpacity={lit ? 0.9 : 0.32}
                          strokeWidth={lit ? 1.4 : 0.9}
                          className="lotus-petal-shape"
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Center Stamen & Step Counter Seal (Generous Padding Inside Gold Ring) */}
                <circle
                  cx="260"
                  cy="260"
                  r="60"
                  fill="#161311"
                  stroke="#E6CFA3"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="52"
                  fill="url(#stamenGold)"
                  fillOpacity={step === 6 ? 0.26 : 0.14}
                  stroke="#C49B54"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <text
                  x="260"
                  y="252"
                  textAnchor="middle"
                  fill="#E6CFA3"
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: '10px',
                    letterSpacing: '0.16em',
                  }}
                >
                  {step === 6 ? 'FULL BLOOM' : `STEP 0${step}`}
                </text>
                <text
                  x="260"
                  y="274"
                  textAnchor="middle"
                  fill="#FAF7F2"
                  style={{
                    fontFamily: '"Instrument Serif", Georgia, serif',
                    fontSize: '18.5px',
                  }}
                >
                  {litPetalsCount} / 16 Petals
                </text>
              </svg>
            </div>

            {/* Live Progress Bar & Summary Pills Under Lotus */}
            <div className="mt-4 w-full max-w-sm space-y-3 text-center">
              <div className="flex items-center justify-center gap-2">
                {Array.from({ length: TOTAL_STEPS }).map((_, idx) => {
                  const sNum = idx + 1;
                  const active = sNum === step;
                  const done = sNum < step;
                  return (
                    <button
                      key={sNum}
                      type="button"
                      onClick={() => setStep(sNum)}
                      aria-label={`Go to planner step ${sNum}`}
                      className={`h-2 rounded-full transition-all ${
                        active
                          ? 'w-9 bg-champagne-light'
                          : done
                            ? 'w-4 bg-champagne/75 hover:bg-champagne-light'
                            : 'w-2.5 bg-alabaster/20 hover:bg-alabaster/40'
                      }`}
                    />
                  );
                })}
              </div>

              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-champagne-light/85">
                {step === 6
                  ? '✦ All 16 petals open — your custom brief is ready'
                  : `Step 0${step} of 0${TOTAL_STEPS} · Custom Quote via WhatsApp`}
              </p>
            </div>
          </div>

          {/* Right Column: Conversational Wizard Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-champagne-light/22 bg-obsidian-soft/90 backdrop-blur-md p-6 sm:p-9 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              {/* Live Context Breadcrumb Pills */}
              {(selectedCeremony || selectedSpace || firstName) && (
                <div className="mb-6 flex flex-wrap items-center gap-2 pb-4 border-b border-alabaster/10">
                  {firstName && (
                    <span className="rounded-full bg-champagne/15 px-3 py-1 font-mono text-[11px] text-champagne-light">
                      Host: {firstName}
                    </span>
                  )}
                  {selectedCeremony && (
                    <span className="rounded-full bg-alabaster/10 px-3 py-1 font-mono text-[11px] text-alabaster/90">
                      {selectedCeremony.label}
                    </span>
                  )}
                  {selectedSpace && (
                    <span className="rounded-full bg-alabaster/10 px-3 py-1 font-mono text-[11px] text-alabaster/90">
                      {selectedSpace.label}
                    </span>
                  )}
                  {addons.length > 0 && (
                    <span className="rounded-full bg-rose/20 px-3 py-1 font-mono text-[11px] text-blush">
                      +{addons.length} craft {addons.length === 1 ? 'touch' : 'touches'}
                    </span>
                  )}
                </div>
              )}

              {/* STEP 1: Host Name */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      Step 01 · Welcome
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      First, what should we call you?
                    </h3>
                    <p className="text-sm text-alabaster/70">
                      We&apos;ll personalize your ceremony brief before sending it to our
                      Machabollaram styling desk.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="lotus-guest-name" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="lotus-guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setStep(2);
                      }}
                      placeholder="e.g., Priya, Karthik, or Sharma Family"
                      className="w-full rounded-2xl border border-alabaster/20 bg-obsidian px-5 py-4 text-base text-alabaster placeholder:text-alabaster/40 focus:border-champagne-light focus:outline-none focus:ring-2 focus:ring-champagne/30"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs font-mono tracking-[0.12em] uppercase text-alabaster/60 hover:text-champagne-light transition-colors"
                    >
                      Skip name →
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-6 py-3.5 text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Ceremony Occasion */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      Step 02 · The Occasion
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      {firstName
                        ? `What are we celebrating, ${firstName}?`
                        : 'What celebration are we styling?'}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PLANNER_CEREMONIES.map((item) => {
                      const active = ceremonyId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setCeremonyId(item.id);
                            setStep(3);
                          }}
                          className={`group rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-champagne-light bg-champagne/18 text-alabaster'
                              : 'border-alabaster/14 bg-obsidian/70 text-alabaster hover:border-champagne-light/60 hover:bg-obsidian'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-2xl leading-tight">
                              {item.label}
                            </span>
                            {active && (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-champagne-light text-obsidian">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-[10.5px] tracking-[0.06em] text-champagne-light/85">
                            {item.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-alabaster/65 hover:text-alabaster"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-5 py-2.5 text-xs sm:text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                    >
                      Next <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Space & Scale */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      Step 03 · Space Proportions
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      Where will the celebration be hosted?
                    </h3>
                    <p className="text-sm text-alabaster/70">
                      This helps us proportion the floral frame, cradle footprint, and
                      pre-muhurtham crew schedule.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {PLANNER_SPACES.map((space) => {
                      const active = spaceId === space.id;
                      return (
                        <button
                          key={space.id}
                          type="button"
                          onClick={() => {
                            setSpaceId(space.id);
                            setStep(4);
                          }}
                          className={`w-full rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-champagne-light bg-champagne/18'
                              : 'border-alabaster/14 bg-obsidian/70 hover:border-champagne-light/60 hover:bg-obsidian'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-base text-alabaster">
                              {space.label}
                            </span>
                            {active && (
                              <Check className="h-4 w-4 text-champagne-light shrink-0" />
                            )}
                          </div>
                          <p className="mt-1 text-xs text-alabaster/65">{space.note}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-alabaster/65 hover:text-alabaster"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-5 py-2.5 text-xs sm:text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                    >
                      Next <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Signature Craft Add-Ons (Multi-Select) */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      Step 04 · Signature Touches
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      Pick any Ashvas details you&apos;d love to include
                    </h3>
                    <p className="text-sm text-alabaster/70">
                      Select as many as you like—or leave blank if you want our studio to
                      suggest a palette.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {PLANNER_ADDONS.map((addon) => {
                      const active = addons.includes(addon);
                      return (
                        <button
                          key={addon}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleAddon(addon)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-[13px] font-medium transition-all ${
                            active
                              ? 'border-champagne-light bg-champagne-light text-obsidian'
                              : 'border-alabaster/18 bg-obsidian/70 text-alabaster/88 hover:border-champagne-light/60'
                          }`}
                        >
                          {active ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <span className="text-champagne-light text-xs">+</span>
                          )}
                          {addon}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-alabaster/65 hover:text-alabaster"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-6 py-3 text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: Muhurtham Date & Hyderabad Area */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      Step 05 · Date &amp; Neighborhood
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      When &amp; where in Hyderabad is the muhurtham?
                    </h3>
                    <p className="text-sm text-alabaster/70">
                      Both fields are optional—sharing your date helps us check our daily
                      8-event slot availability right away.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lotus-date"
                        className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne-light/90"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        Ceremony Date
                      </label>
                      <input
                        id="lotus-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-alabaster/20 bg-obsidian px-4 py-3.5 text-sm text-alabaster [color-scheme:dark] focus:border-champagne-light focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lotus-locality"
                        className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne-light/90"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Hyderabad Area
                      </label>
                      <input
                        id="lotus-locality"
                        type="text"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        placeholder="e.g., Kompally, Jubilee Hills..."
                        className="w-full rounded-xl border border-alabaster/20 bg-obsidian px-4 py-3.5 text-sm text-alabaster placeholder:text-alabaster/40 focus:border-champagne-light focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {QUICK_LOCALITIES.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setLocality(area)}
                        className={`rounded-full px-3 py-1 text-[11.5px] transition-colors ${
                          locality === area
                            ? 'bg-champagne-light text-obsidian font-medium'
                            : 'bg-alabaster/8 text-alabaster/75 hover:bg-alabaster/16'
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
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-alabaster/65 hover:text-alabaster"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(6)}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne-light px-6 py-3 text-sm font-semibold text-obsidian hover:bg-alabaster transition-colors"
                    >
                      <Sparkles className="h-4 w-4" />
                      Open Full Brief
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 6: Full Bloom Summary & Direct WhatsApp Handoff */}
              {step === 6 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-champagne-light">
                      ✦ Step 06 · Full Bloom · Custom Quote Ready
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl text-alabaster">
                      {firstName
                        ? `${firstName}'s Ceremony Brief is Ready.`
                        : 'Your Ceremony Brief is Ready.'}
                    </h3>
                  </div>

                  {/* Practical Space-Aware Studio Note */}
                  <div className="rounded-2xl border border-champagne-light/30 bg-champagne/10 p-4 text-xs sm:text-[13.5px] leading-relaxed text-champagne-light">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] block mb-1 text-alabaster">
                      Ashvas Studio Fit Note
                    </span>
                    {studioInsight}
                  </div>

                  {/* Brief Preview */}
                  <div className="rounded-2xl border border-alabaster/12 bg-obsidian p-4 space-y-2 text-xs sm:text-[13px] text-alabaster/85">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <p>
                        <span className="text-alabaster/50">Ceremony: </span>
                        {selectedCeremony?.label ?? 'Custom Celebration'}
                      </p>
                      <p>
                        <span className="text-alabaster/50">Space: </span>
                        {selectedSpace?.label ?? 'To be confirmed'}
                      </p>
                      <p>
                        <span className="text-alabaster/50">Date: </span>
                        {eventDate || 'Flexible / Upcoming'}
                      </p>
                      <p>
                        <span className="text-alabaster/50">Area: </span>
                        {locality.trim() || 'Hyderabad'}
                      </p>
                    </div>
                    {addons.length > 0 && (
                      <p className="pt-1 border-t border-alabaster/10">
                        <span className="text-alabaster/50">Selected Touches: </span>
                        {addons.join(' · ')}
                      </p>
                    )}
                  </div>

                  {/* Optional Extra Notes */}
                  <div>
                    <label
                      htmlFor="lotus-notes"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-alabaster/65"
                    >
                      Anything else? (Optional palette, reference photo, or baby name
                      reveal cue)
                    </label>
                    <textarea
                      id="lotus-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Pastel blush & ivory flowers, morning 9:30 AM muhurtham..."
                      className="w-full rounded-xl border border-alabaster/18 bg-obsidian px-4 py-3 text-sm text-alabaster placeholder:text-alabaster/40 focus:border-champagne-light focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(formattedBrief)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-champagne-light px-6 py-3.5 text-sm font-semibold text-obsidian shadow-[0_10px_30px_rgba(196,155,84,0.35)] hover:bg-alabaster transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        Send Brief on WhatsApp
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-alabaster/20 bg-obsidian px-4 py-3.5 text-xs font-medium text-alabaster hover:border-champagne-light transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-champagne-light" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-champagne-light" />
                            Copy Brief
                          </>
                        )}
                      </button>
                    </div>
                    <p className="font-mono text-[10.5px] text-alabaster/55">
                      Opens WhatsApp to {BRAND.phoneDisplay} with your personalized brief
                      pre-filled.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-alabaster/10 text-xs font-mono text-alabaster/60">
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="inline-flex items-center gap-1.5 hover:text-alabaster"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Edit Date / Area
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 hover:text-champagne-light"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Start Fresh
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
