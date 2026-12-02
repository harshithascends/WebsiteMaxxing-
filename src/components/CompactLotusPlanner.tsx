'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import {
  BRAND,
  PLANNER_ADDONS,
  PLANNER_CEREMONIES,
  PLANNER_SPACES,
  buildWhatsAppUrl,
  type CeremonyId,
} from '@/data/ashvas';

interface CompactLotusPlannerProps {
  preselectedCeremony: CeremonyId | null;
  preselectNonce: number;
}

const QUICK_AREAS = ['Kompally', 'Alwal', 'Secunderabad', 'Jubilee Hills', 'Gachibowli'];

export function CompactLotusPlanner({
  preselectedCeremony,
  preselectNonce,
}: CompactLotusPlannerProps) {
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

  useEffect(() => {
    if (preselectedCeremony && preselectNonce > 0) {
      setCeremonyId(preselectedCeremony);
      setStep(guestName.trim() ? 3 : 1);
    }
  }, [preselectedCeremony, preselectNonce, guestName]);

  const firstName = guestName.trim().split(/\s+/)[0] || '';
  const selectedCeremony = PLANNER_CEREMONIES.find((c) => c.id === ceremonyId);
  const selectedSpace = PLANNER_SPACES.find((s) => s.id === spaceId);

  const litCount = useMemo(() => {
    let n = 2;
    if (guestName.trim() || step >= 2) n += 2;
    if (ceremonyId) n += 3;
    if (spaceId) n += 3;
    if (addons.length > 0 || step >= 5) n += 2;
    if (eventDate || locality.trim() || step >= 6) n += 2;
    if (step === 6) n = 16;
    return Math.min(16, n);
  }, [guestName, step, ceremonyId, spaceId, addons.length, eventDate, locality]);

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

  const toggleAddon = (a: string) =>
    setAddons((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="planner"
      className="bg-[#0B1026] py-16 sm:py-22 text-[#F5EFE6] border-t border-[#E6BD63]/15"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Minimal 16-Petal Blooming Lotus */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="w-full max-w-[270px] sm:max-w-[330px] aspect-square">
              <svg
                viewBox="0 0 440 440"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label={`Opening lotus with ${litCount} of 16 petals lit`}
              >
                <defs>
                  <linearGradient id="lOuterLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFF1C2" />
                    <stop offset="55%" stopColor="#E6BD63" />
                    <stop offset="100%" stopColor="#8E6822" />
                  </linearGradient>
                  <linearGradient id="lInnerLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFFBF3" />
                    <stop offset="55%" stopColor="#E8B2BE" />
                    <stop offset="100%" stopColor="#9C5667" />
                  </linearGradient>
                </defs>

                <circle
                  cx="220"
                  cy="220"
                  r="192"
                  fill="none"
                  stroke="#E6BD63"
                  strokeOpacity="0.18"
                  strokeDasharray="2 7"
                />

                <g className="lotus-turn">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const lit = litCount >= i * 2 + 2;
                    return (
                      <g key={`o-${i}`} transform={`rotate(${i * 45} 220 220)`}>
                        <path
                          d="M220 34 C248 80 260 136 220 208 C180 136 192 80 220 34 Z"
                          fill={lit ? 'url(#lOuterLit)' : '#141C3C'}
                          stroke={lit ? '#FFF1C2' : '#E6BD63'}
                          strokeOpacity={lit ? 0.9 : 0.25}
                          strokeWidth="1.2"
                          className="lotus-petal"
                        />
                      </g>
                    );
                  })}
                  {Array.from({ length: 8 }).map((_, i) => {
                    const lit = litCount >= i * 2 + 1;
                    return (
                      <g key={`in-${i}`} transform={`rotate(${i * 45 + 22.5} 220 220)`}>
                        <path
                          d="M220 76 C242 114 248 158 220 210 C192 158 198 114 220 76 Z"
                          fill={lit ? 'url(#lInnerLit)' : '#1B244B'}
                          stroke={lit ? '#FFFBF3' : '#E6BD63'}
                          strokeOpacity={lit ? 0.88 : 0.22}
                          strokeWidth="1"
                          className="lotus-petal"
                        />
                      </g>
                    );
                  })}
                </g>

                <circle
                  cx="220"
                  cy="220"
                  r="52"
                  fill="#0B1026"
                  stroke="#E6BD63"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <text
                  x="220"
                  y="214"
                  textAnchor="middle"
                  fill="#E6BD63"
                  style={{ fontSize: '9.5px', letterSpacing: '0.18em' }}
                >
                  {step === 6 ? 'FULL BLOOM' : `STEP 0${step}`}
                </text>
                <text
                  x="220"
                  y="234"
                  textAnchor="middle"
                  fill="#FFFBF3"
                  className="font-editorial"
                  style={{ fontSize: '18px' }}
                >
                  {litCount} / 16
                </text>
              </svg>
            </div>

            <div className="mt-4 flex items-center gap-2">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStep(n)}
                  aria-label={`Step ${n}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    n === step
                      ? 'w-7 bg-[#E6BD63]'
                      : n < step
                        ? 'w-3 bg-[#E6BD63]/55'
                        : 'w-2 bg-[#F5EFE6]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Crisp Hairline 6-Step Wizard */}
          <div className="lg:col-span-7 border border-[#F5EFE6]/14 bg-[#0E1531] p-6 sm:p-9">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6BD63] mb-2">
              Opening Lotus Planner · 0{step} / 06
            </p>

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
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
                  className="w-full border-b border-[#F5EFE6]/30 bg-transparent py-3 text-lg text-[#FFFBF3] placeholder:text-[#F5EFE6]/35 focus:border-[#E6BD63] focus:outline-none"
                />
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs uppercase tracking-[0.14em] text-[#F5EFE6]/55 hover:text-[#F5EFE6] cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 bg-[#E6BD63] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1026] hover:bg-[#FFFBF3] transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
                  {firstName ? `What are we celebrating, ${firstName}?` : 'What are we celebrating?'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PLANNER_CEREMONIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCeremonyId(c.id);
                        setStep(3);
                      }}
                      className={`border p-3.5 text-left transition-colors cursor-pointer ${
                        ceremonyId === c.id
                          ? 'border-[#E6BD63] bg-[#E6BD63]/14'
                          : 'border-[#F5EFE6]/15 hover:border-[#E6BD63]/60'
                      }`}
                    >
                      <span className="block font-editorial text-2xl text-[#FFFBF3]">
                        {c.label}
                      </span>
                      <span className="text-[11px] text-[#F5EFE6]/60">{c.sub}</span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#F5EFE6]/60 hover:text-[#FFFBF3] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs uppercase tracking-[0.12em] text-[#E6BD63] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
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
                      className={`w-full border p-3.5 text-left transition-colors cursor-pointer ${
                        spaceId === s.id
                          ? 'border-[#E6BD63] bg-[#E6BD63]/14'
                          : 'border-[#F5EFE6]/15 hover:border-[#E6BD63]/60'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[#FFFBF3]">
                        {s.label}
                      </span>
                      <span className="text-xs text-[#F5EFE6]/60">{s.note}</span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#F5EFE6]/60 hover:text-[#FFFBF3] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="text-xs uppercase tracking-[0.12em] text-[#E6BD63] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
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
                        className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#E6BD63] bg-[#E6BD63] text-[#0B1026] font-medium'
                            : 'border-[#F5EFE6]/20 text-[#F5EFE6]/85 hover:border-[#E6BD63]/60'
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
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#F5EFE6]/60 hover:text-[#FFFBF3] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="inline-flex items-center gap-2 bg-[#E6BD63] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1026] hover:bg-[#FFFBF3] cursor-pointer"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
                  Date &amp; Hyderabad neighborhood
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    aria-label="Ceremony date"
                    className="border-b border-[#F5EFE6]/30 bg-transparent py-2.5 text-sm text-[#FFFBF3] [color-scheme:dark] focus:border-[#E6BD63] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="Area (e.g., Kompally, Jubilee Hills)"
                    aria-label="Hyderabad area"
                    className="border-b border-[#F5EFE6]/30 bg-transparent py-2.5 text-sm text-[#FFFBF3] placeholder:text-[#F5EFE6]/40 focus:border-[#E6BD63] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setLocality(area)}
                      className={`border px-3 py-1 text-[11px] transition-colors cursor-pointer ${
                        locality === area
                          ? 'border-[#E6BD63] text-[#E6BD63]'
                          : 'border-[#F5EFE6]/18 text-[#F5EFE6]/65 hover:text-[#FFFBF3]'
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
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#F5EFE6]/60 hover:text-[#FFFBF3] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="inline-flex items-center gap-2 bg-[#E6BD63] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1026] hover:bg-[#FFFBF3] cursor-pointer"
                  >
                    Complete Brief <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFFBF3]">
                  {firstName ? `${firstName}'s brief is ready.` : 'Your brief is ready.'}
                </h2>
                <div className="border border-[#F5EFE6]/14 bg-[#0B1026] p-4 text-xs sm:text-[13px] space-y-1.5 text-[#F5EFE6]/85">
                  <p>
                    <span className="text-[#F5EFE6]/45">Ceremony:</span>{' '}
                    {selectedCeremony?.label ?? 'Custom Celebration'} ·{' '}
                    {selectedSpace?.label ?? 'Space TBD'}
                  </p>
                  <p>
                    <span className="text-[#F5EFE6]/45">When &amp; Where:</span>{' '}
                    {eventDate || 'Flexible'} · {locality.trim() || 'Hyderabad'}
                  </p>
                  {addons.length > 0 && (
                    <p>
                      <span className="text-[#F5EFE6]/45">Touches:</span>{' '}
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
                  className="w-full border-b border-[#F5EFE6]/25 bg-transparent py-2 text-sm text-[#FFFBF3] placeholder:text-[#F5EFE6]/35 focus:border-[#E6BD63] focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl(formattedBrief)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#E6BD63] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1026] hover:bg-[#FFFBF3] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center gap-1.5 border border-[#F5EFE6]/25 px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#F5EFE6] hover:border-[#E6BD63] cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#E6BD63]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setGuestName('');
                      setCeremonyId(null);
                      setSpaceId(null);
                      setAddons([]);
                      setEventDate('');
                      setLocality('');
                      setNotes('');
                    }}
                    className="ml-auto inline-flex items-center gap-1 text-xs text-[#F5EFE6]/50 hover:text-[#E6BD63] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
                <p className="text-[11px] text-[#F5EFE6]/45">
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
