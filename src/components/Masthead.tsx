'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Lotus Planner', href: '#planner' },
];

export function Masthead() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#F5F0E6] border-b border-[rgba(20,16,12,0.14)]">
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between px-5 sm:px-9 lg:px-12">
        {/* Left: Sharp Editorial Monogram */}
        <a
          href="#top"
          aria-label="Ashvas Events — Home"
          className="inline-flex items-center gap-3 text-[#14100C] focus:outline-none"
        >
          <svg
            width="28"
            height="32"
            viewBox="0 0 44 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M22 2.5L40.5 13.2V34.8L22 45.5L3.5 34.8V13.2L22 2.5Z"
              stroke="#B57C1F"
              strokeWidth="1.9"
            />
            <path
              d="M22 14C23.8 18 23.8 22 22 25.8C20.2 22 20.2 18 22 14Z"
              fill="#B57C1F"
            />
            <path
              d="M22 25.2C24.8 22.4 28.4 20.8 31.4 21.4C29.6 24.4 26.4 26.2 22 25.2Z"
              fill="#B57C1F"
              fillOpacity="0.82"
            />
            <path
              d="M22 25.2C19.2 22.4 15.6 20.8 12.6 21.4C14.4 24.4 17.6 26.2 22 25.2Z"
              fill="#B57C1F"
              fillOpacity="0.82"
            />
          </svg>
          <span className="flex items-baseline gap-2.5">
            <span className="font-editorial text-[24px] tracking-[0.12em] uppercase leading-none">
              Ashvas
            </span>
            <span className="hidden sm:inline font-editorial-mono text-[10px] tracking-[0.2em] uppercase text-[#6E655D]">
              Hyderabad
            </span>
          </span>
        </a>

        {/* Center: Editorial Print Metadata */}
        <p className="hidden lg:block font-editorial-mono text-[10.5px] tracking-[0.22em] uppercase text-[#6E655D]">
          17.51° N · 78.51° E — Machabollaram Studio
        </p>

        {/* Right: Minimal Text Navigation + Hairline Action */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link font-grotesk text-[13px] font-medium tracking-[0.06em] uppercase text-[#14100C]/85 hover:text-[#14100C] transition-colors"
            >
              {item.label}
            </a>
          ))}

          <a
            href={buildWhatsAppUrl(
              'Hello Ashvas Events! I would like to inquire about styling a ceremony in Hyderabad.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#14100C] px-4 py-2 font-editorial-mono text-[11px] tracking-[0.16em] uppercase text-[#14100C] hover:bg-[#14100C] hover:text-[#F5F0E6] transition-colors"
          >
            Inquire ↗
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[rgba(20,16,12,0.22)] text-[#14100C]"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Solid Paper Drawer */}
      {open && (
        <div className="md:hidden border-t border-[rgba(20,16,12,0.14)] bg-[#F5F0E6] px-6 py-6 space-y-5">
          <div className="flex flex-col divide-y divide-[rgba(20,16,12,0.12)]">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3.5 font-editorial text-3xl text-[#14100C]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 font-editorial-mono text-xs uppercase tracking-[0.14em]">
            <a href={`tel:${BRAND.phoneRaw}`} className="text-[#6E655D]">
              {BRAND.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to inquire about styling a ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#14100C] bg-[#14100C] px-4 py-2 text-[#F5F0E6]"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
