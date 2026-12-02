'use client';

import { useId } from 'react';

interface AshvasLogoProps {
  /** 'compact' for navbar; 'full' includes the delicate tapered chandelier tagline below */
  variant?: 'compact' | 'full';
  /** 'light' for white/ivory surfaces; 'dark' for midnight-blue intro */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Bespoke ASHVAS EVENTS Luxury Vector Logo
 * Features a miniature Chandelier Crown & Luminous Pearl Drop nestled
 * directly above the 'V' of ASHVAS — rendered in multi-stop Chandelier Gold
 * with chiseled Cinzel Roman capitals and a tapered pearl-filament tagline.
 */
export function AshvasLogo({
  variant = 'compact',
  tone = 'light',
  size = 'sm',
  className = '',
}: AshvasLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ashvas-gold-${uid}`;
  const pearlId = `ashvas-pearl-${uid}`;
  const isDark = tone === 'dark';

  const sizeConfig = {
    sm: {
      wordClass: 'text-[19px] sm:text-[21px] tracking-[0.1em]',
      eventsClass: 'text-[16px] sm:text-[18px] tracking-[0.14em]',
      ornamentW: 26,
      ornamentH: 20,
      ornamentTop: '-top-[13px]',
      tagClass: 'text-[10px] tracking-[0.2em]',
      lineW: 'w-8',
      padTop: 'pt-2.5',
    },
    md: {
      wordClass: 'text-[30px] sm:text-[36px] tracking-[0.1em]',
      eventsClass: 'text-[26px] sm:text-[31px] tracking-[0.13em]',
      ornamentW: 40,
      ornamentH: 30,
      ornamentTop: '-top-[21px]',
      tagClass: 'text-[12.5px] tracking-[0.18em]',
      lineW: 'w-12 sm:w-16',
      padTop: 'pt-4',
    },
    lg: {
      wordClass: 'text-[34px] sm:text-[48px] tracking-[0.11em]',
      eventsClass: 'text-[29px] sm:text-[41px] tracking-[0.14em]',
      ornamentW: 52,
      ornamentH: 38,
      ornamentTop: '-top-[28px]',
      tagClass: 'text-[13px] sm:text-[15px] tracking-[0.18em]',
      lineW: 'w-14 sm:w-20',
      padTop: 'pt-6',
    },
  }[size];

  const textGradClass = isDark
    ? 'gold-chandelier-text-dark'
    : 'gold-chandelier-text';
  const strokeMain = isDark ? '#F5DC8E' : '#B88924';
  const dotColor = isDark ? '#F5DC8E' : '#C59B38';
  const tagColor = isDark ? 'text-[#F5EFE6]/82' : 'text-[#8C6820]';

  return (
    <span
      className={`inline-flex flex-col items-center select-none leading-none ${sizeConfig.padTop} ${className}`}
    >
      {/* Main Wordmark Row: ASHVAS EVENTS with Chandelier-Pearl Jewel Over the 'V' */}
      <span className="inline-flex items-baseline gap-[0.34em] font-logo uppercase">
        <span className={`inline-flex items-baseline font-semibold ${sizeConfig.wordClass}`}>
          <span className={textGradClass}>ASH</span>

          {/* 'V' cradles our bespoke miniature Chandelier Crown & Luminous Pearl Drop */}
          <span className="relative inline-block">
            <svg
              width={sizeConfig.ornamentW}
              height={sizeConfig.ornamentH}
              viewBox="0 0 56 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${sizeConfig.ornamentTop} overflow-visible`}
            >
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  {isDark ? (
                    <>
                      <stop offset="0%" stopColor="#D6A942" />
                      <stop offset="45%" stopColor="#FFF2C4" />
                      <stop offset="100%" stopColor="#E6BD63" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#855C12" />
                      <stop offset="45%" stopColor="#E8CA74" />
                      <stop offset="100%" stopColor="#B0801E" />
                    </>
                  )}
                </linearGradient>
                <radialGradient id={pearlId} cx="36%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="48%" stopColor="#FBF3E0" />
                  <stop offset="88%" stopColor="#D9B768" />
                  <stop offset="100%" stopColor="#9A7120" />
                </radialGradient>
              </defs>

              {/* Top suspension stem & jewel ring */}
              <line
                x1="28"
                y1="2"
                x2="28"
                y2="9"
                stroke={`url(#${gradId})`}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="28" cy="2.5" r="1.8" fill={`url(#${gradId})`} />

              {/* Graceful swept chandelier arms (left & right scalloped curves) */}
              <path
                d="M28 11 C21 11 14 14.5 9 20.5 C13.5 21.5 18 20.5 22 17.8"
                stroke={`url(#${gradId})`}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M28 11 C35 11 42 14.5 47 20.5 C42.5 21.5 38 20.5 34 17.8"
                stroke={`url(#${gradId})`}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Inner chandelier halo crown */}
              <path
                d="M17 15.5 C21.5 12.2 34.5 12.2 39 15.5"
                stroke={`url(#${gradId})`}
                strokeWidth="1.35"
                strokeLinecap="round"
              />

              {/* Side crystal teardrop pendants */}
              <path
                d="M11 22.5 L12.8 27.2 L11 30.2 L9.2 27.2 Z"
                fill={`url(#${gradId})`}
              />
              <path
                d="M45 22.5 L46.8 27.2 L45 30.2 L43.2 27.2 Z"
                fill={`url(#${gradId})`}
              />

              {/* Inner micro crystal drops */}
              <circle cx="19.5" cy="24.5" r="1.45" fill={`url(#${gradId})`} />
              <circle cx="36.5" cy="24.5" r="1.45" fill={`url(#${gradId})`} />

              {/* Centerpiece suspended luminous Hyderabad Pearl inside gold bezel */}
              <line
                x1="28"
                y1="14"
                x2="28"
                y2="21"
                stroke={`url(#${gradId})`}
                strokeWidth="1.3"
              />
              <circle
                cx="28"
                cy="27"
                r="6.2"
                fill={`url(#${pearlId})`}
                stroke={strokeMain}
                strokeWidth="1.2"
              />
              {/* Crisp pinhole specular glint on pearl */}
              <circle cx="25.8" cy="24.8" r="1.5" fill="#FFFFFF" fillOpacity="0.95" />

              {/* Subtle 4-point chandelier star twinkle off top-right */}
              <path
                d="M46 5.5 L47.1 9.2 L50.8 10.3 L47.1 11.4 L46 15.1 L44.9 11.4 L41.2 10.3 L44.9 9.2 Z"
                fill={isDark ? '#FFF4CE' : '#C59B38'}
              />
            </svg>
            <span className={textGradClass}>V</span>
          </span>

          <span className={textGradClass}>AS</span>
        </span>

        <span className={`font-normal ${sizeConfig.eventsClass} ${textGradClass}`}>
          EVENTS
        </span>
      </span>

      {/* Optional Full Lockup Tapered Gold Hairline & Pearl-Dot Tagline */}
      {variant === 'full' && (
        <span className="mt-2.5 inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`inline-flex items-center ${sizeConfig.lineW}`}
          >
            <span
              className="block h-[1px] flex-1"
              style={{
                background: `linear-gradient(90deg, transparent, ${dotColor})`,
              }}
            />
            <span
              className="block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: dotColor }}
            />
          </span>

          <span
            className={`font-editorial italic font-normal whitespace-nowrap ${sizeConfig.tagClass} ${tagColor}`}
          >
            Every detail, strung together
          </span>

          <span
            aria-hidden="true"
            className={`inline-flex items-center ${sizeConfig.lineW}`}
          >
            <span
              className="block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: dotColor }}
            />
            <span
              className="block h-[1px] flex-1"
              style={{
                background: `linear-gradient(270deg, transparent, ${dotColor})`,
              }}
            />
          </span>
        </span>
      )}
    </span>
  );
}
