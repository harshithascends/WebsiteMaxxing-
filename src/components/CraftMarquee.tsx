import { MARQUEE_ITEMS } from '../data/ashvas';

export function CraftMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Ashvas Events craftsmanship highlights"
      className="marquee-wrap relative overflow-hidden bg-obsidian border-y border-champagne/25 py-4 text-alabaster"
    >
      <div className="marquee-fade">
        <div className="marquee-track items-center gap-8 px-4">
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 whitespace-nowrap"
            >
              <span className="font-mono text-[11.5px] tracking-[0.16em] uppercase text-alabaster/90">
                {item}
              </span>
              <span className="text-champagne text-sm leading-none" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
