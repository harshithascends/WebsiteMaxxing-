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
      className="bg-[#FAF7F0] py-16 sm:py-22 text-[#171410] border-t border-[rgba(197,155,56,0.26)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Radiant White & Satin-Gold 16-Petal Opening Lotus */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="w-full max-w-[270px] sm:max-w-[330px] aspect-square">
              <svg
                viewBox="0 0 440 440"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label={`Opening gold and white lotus with ${litCount} of 16 petals lit`}
              >
                <defs>
                  <linearGradient id="wgOuterLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#F5DC93" />
                    <stop offset="52%" stopColor="#C59B38" />
                    <stop offset="100%" stopColor="#8F6919" />
                  </linearGradient>
                  <linearGradient id="wgInnerLit" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="58%" stopColor="#F4E5BE" />
                    <stop offset="100%" stopColor="#CFA74A" />
                  </linearGradient>
                </defs>

                <circle
                  cx="220"
                  cy="220"
                  r="192"
                  fill="none"
                  stroke="#C59B38"
                  strokeOpacity="0.28"
                  strokeDasharray="2 7"
                />

                <g className="lotus-turn">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const lit = litCount >= i * 2 + 2;
                    return (
                      <g key={`o-${i}`} transform={`rotate(${i * 45} 220 220)`}>
                        <path
                          d="M220 34 C248 80 260 136 220 208 C180 136 192 80 220 34 Z"
                          fill={lit ? 'url(#wgOuterLit)' : '#FFFFFF'}
                          stroke={lit ? '#96701D' : '#C59B38'}
                          strokeOpacity={lit ? 0.65 : 0.35}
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
                          fill={lit ? 'url(#wgInnerLit)' : '#FDFBF6'}
                          stroke="#C59B38"
                          strokeOpacity={lit ? 0.78 : 0.32}
                          strokeWidth="1.1"
                          className="lotus-petal"
                        />
                      </g>
                    );
                  })}
                </g>

                <circle
                  cx="220"
                  cy="220"
                  r="54"
                  fill="#FFFFFF"
                  stroke="#C59B38"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                />
                <text
                  x="220"
                  y="214"
                  textAnchor="middle"
                  fill="#96701D"
                  style={{ fontSize: '9.5px', letterSpacing: '0.18em', fontWeight: 600 }}
                >
                  {step === 6 ? 'FULL BLOOM' : `STEP 0${step}`}
                </text>
                <text
                  x="220"
                  y="234"
                  textAnchor="middle"
                  fill="#171410"
                  className="font-editorial"
                  style={{ fontSize: '18.5px' }}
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
                      ? 'w-7 bg-[#C59B38]'
                      : n < step
                        ? 'w-3 bg-[#C59B38]/55'
                        : 'w-2 bg-[#C59B38]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Crisp Pure-White & Gold 6-Step Wizard Card */}
          <div className="lg:col-span-7 rounded-[6px] border border-[rgba(197,155,56,0.38)] bg-white p-6 sm:p-9 shadow-[0_14px_42px_rgba(150,112,29,0.08)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C59B38] mb-2">
              Opening Lotus Planner · 0{step} / 06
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
                    className="inline-flex items-center gap-2 bg-[#C59B38] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#171410]">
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
                          ? 'border-[#C59B38] bg-[#FAF7F0]'
                          : 'border-[rgba(197,155,56,0.28)] hover:border-[#C59B38] hover:bg-[#FAF7F0]/60'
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
                      className={`w-full border p-3.5 text-left transition-colors cursor-pointer ${
                        spaceId === s.id
                          ? 'border-[#C59B38] bg-[#FAF7F0]'
                          : 'border-[rgba(197,155,56,0.28)] hover:border-[#C59B38] hover:bg-[#FAF7F0]/60'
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
                        className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C59B38] bg-[#C59B38] text-white font-medium'
                            : 'border-[rgba(197,155,56,0.34)] text-[#433C33] hover:border-[#C59B38]'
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
                    className="inline-flex items-center gap-2 bg-[#C59B38] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] cursor-pointer"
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
                      onClick={() => setLocality(area)}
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
                    className="inline-flex items-center gap-2 bg-[#C59B38] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] cursor-pointer"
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
                    className="inline-flex items-center gap-2 bg-[#C59B38] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#96701D] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center gap-1.5 border border-[rgba(197,155,56,0.45)] px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#171410] hover:border-[#C59B38] hover:text-[#96701D] cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#C59B38]" /> : <Copy className="h-3.5 w-3.5 text-[#C59B38]" />}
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
