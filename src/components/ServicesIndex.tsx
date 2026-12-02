'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl, type CeremonyId } from '@/data/ashvas';

interface ServicesIndexProps {
  onSelectForPlanner: (id: CeremonyId) => void;
}

export function ServicesIndex({ onSelectForPlanner }: ServicesIndexProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  return (
    <section
      id="services"
      className="border-t border-[rgba(197,155,56,0.22)] bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[rgba(197,155,56,0.24)]">
          <h2 className="font-editorial text-[clamp(34px,4.5vw,54px)] leading-[0.98] tracking-[-0.03em] text-[#171410]">
            What We <span className="italic text-[#C59B38]">Style</span>
          </h2>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-[#766D60]">
            Fresh dawn florals and handcrafted cradles—sized for 8ft Hyderabad homes or
            full banquet halls. Up to 8 setups a day.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 6 Crisp Gold-Hairline Rows */}
          <div className="lg:col-span-7 divide-y divide-[rgba(197,155,56,0.2)] border-b border-[rgba(197,155,56,0.2)]">
            {SERVICES.map((service, idx) => {
              const active = idx === activeIdx;
              return (
                <div key={service.id} className="py-4">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="group flex w-full items-baseline justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-[11px] tracking-[0.14em] transition-colors ${
                          active ? 'text-[#C59B38] font-medium' : 'text-[#766D60]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span
                        className={`font-editorial text-[clamp(24px,2.8vw,34px)] leading-tight tracking-[-0.02em] transition-all ${
                          active
                            ? 'text-[#96701D] italic translate-x-1'
                            : 'text-[#171410]/75 group-hover:text-[#171410]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <span className="hidden sm:inline text-[11px] uppercase tracking-[0.08em] text-[#766D60]">
                      {service.spaceFit}
                    </span>
                  </button>

                  {active && (
                    <div className="mt-4 space-y-3 lg:hidden">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[rgba(197,155,56,0.35)] bg-[#FAF7F0] p-1">
                        <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="95vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-[#433C33]">
                        {service.lead}
                      </p>
                      <div className="flex items-center gap-5 pt-1 text-xs uppercase tracking-[0.08em]">
                        <button
                          type="button"
                          onClick={() => onSelectForPlanner(service.id)}
                          className="text-[#96701D] font-medium underline underline-offset-4 cursor-pointer"
                        >
                          Plan This Ceremony →
                        </button>
                        <a
                          href={buildWhatsAppUrl(service.whatsappPrompt)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#766D60] hover:text-[#171410]"
                        >
                          WhatsApp ↗
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Live Crossfade Gold-Framed Preview */}
          <div className="hidden lg:block lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[6px] border border-[rgba(197,155,56,0.4)] bg-[#FAF7F0] p-1.5 shadow-[0_14px_38px_rgba(150,112,29,0.1)]">
                  <div className="relative h-full w-full overflow-hidden rounded-[3px]">
                    <Image
                      src={current.image}
                      alt={current.imageAlt}
                      fill
                      sizes="42vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#C59B38]">
                    {current.subtitle} · {current.spaceFit}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#433C33]">
                    {current.lead}
                  </p>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectForPlanner(current.id)}
                    className="inline-flex items-center gap-2 bg-[#C59B38] px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.1em] text-white hover:bg-[#96701D] transition-colors cursor-pointer"
                  >
                    Plan This Ceremony
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(current.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="minimal-link text-[12px] uppercase tracking-[0.1em] text-[#171410]"
                  >
                    WhatsApp ↗
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
