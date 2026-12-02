interface AshvasEmblemProps {
  tone?: 'dark' | 'light';
  showSub?: boolean;
  className?: string;
}

export function AshvasEmblem({
  tone = 'dark',
  showSub = true,
  className = '',
}: AshvasEmblemProps) {
  const isLight = tone === 'light';
  const hexStroke = isLight ? '#E6CFA3' : '#9C7632';
  const accentFill = isLight ? '#E6CFA3' : '#B5893D';
  const wordColor = isLight ? 'text-alabaster' : 'text-obsidian';
  const subColor = isLight ? 'text-champagne-light/85' : 'text-champagne-dark';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="42"
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer double hexagonal crest echoing Ashvas's signature emblem */}
        <path
          d="M22 2.5L40.5 13.2V34.8L22 45.5L3.5 34.8V13.2L22 2.5Z"
          stroke={hexStroke}
          strokeWidth="1.75"
        />
        <path
          d="M22 6.8L36.8 15.4V32.6L22 41.2L7.2 32.6V15.4L22 6.8Z"
          stroke={hexStroke}
          strokeOpacity="0.42"
          strokeWidth="1"
        />
        {/* Celebratory lotus/floral burst motif inside the hexagon */}
        <path
          d="M22 13C24.2 17.4 24.2 21.8 22 26C19.8 21.8 19.8 17.4 22 13Z"
          fill={accentFill}
        />
        <path
          d="M22 25.5C25.2 22.3 29.2 20.6 32.5 21.2C30.4 24.6 26.8 26.7 22 25.5Z"
          fill={accentFill}
          fillOpacity="0.82"
        />
        <path
          d="M22 25.5C18.8 22.3 14.8 20.6 11.5 21.2C13.6 24.6 17.2 26.7 22 25.5Z"
          fill={accentFill}
          fillOpacity="0.82"
        />
        <path
          d="M22 26.5C24.6 27.2 26.8 29.4 27.6 32.2C24.8 31.6 22.8 29.7 22 26.5Z"
          fill={accentFill}
          fillOpacity="0.58"
        />
        <path
          d="M22 26.5C19.4 27.2 17.2 29.4 16.4 32.2C19.2 31.6 21.2 29.7 22 26.5Z"
          fill={accentFill}
          fillOpacity="0.58"
        />
        <circle cx="22" cy="10.2" r="1.3" fill={accentFill} />
        <circle cx="13.5" cy="16.4" r="1" fill={accentFill} fillOpacity="0.7" />
        <circle cx="30.5" cy="16.4" r="1" fill={accentFill} fillOpacity="0.7" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[23px] tracking-[0.14em] uppercase ${wordColor}`}
        >
          Ashvas
        </span>
        {showSub && (
          <span
            className={`font-mono text-[9.5px] tracking-[0.22em] uppercase mt-0.5 ${subColor}`}
          >
            Events · Hyderabad
          </span>
        )}
      </span>
    </span>
  );
}
