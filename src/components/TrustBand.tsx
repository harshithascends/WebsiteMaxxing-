// Facts only from Ashvas' own listing, WhatsApp auto-reply and portfolio
const FACTS = [
  { value: 'Up to 8', label: 'events a day, so every family gets personal attention' },
  { value: '8ft → 20ft+', label: 'from apartment living rooms to banquet stages' },
  { value: 'Fresh', label: 'dawn-sourced malli jasmine, roses & banana leaf' },
  { value: 'Hyd + 100 km', label: 'served from our Machabollaram studio' },
] as const;

export function TrustBand() {
  return (
    <section
      aria-label="Why families choose Ashvas"
      className="border-y border-[rgba(197,155,56,0.28)] bg-[#FFFDF8]"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-px bg-[rgba(197,155,56,0.22)] lg:grid-cols-4">
        {FACTS.map((f) => (
          <div key={f.value} className="bg-[#FFFDF8] px-5 py-6 sm:px-10 sm:py-8">
            <p className="font-editorial text-[clamp(24px,2.6vw,34px)] leading-none tracking-[-0.02em] text-[#96701D]">
              {f.value}
            </p>
            <p className="mt-2 text-[12.5px] leading-snug text-[#766D60]">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
