'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Planner', href: '#planner' },
  { label: 'Contact', href: '#contact' },
];

export function Masthead() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#F2EEE6]/92 backdrop-blur-[2px] border-b border-[rgba(14,15,20,0.08)]">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-10">
        {/* Ultra-Minimal Single-Stroke Arch & Pearl Mark + Wordmark */}
        <a
          href="#top"
          aria-label="Ashvas Events"
          className="inline-flex items-center gap-2.5 text-[#0E0F14] focus:outline-none"
        >
          <svg
            width="18"
            height="22"
            viewBox="0 0 30 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 34V15C3 8.37258 8.37258 3 15 3C21.6274 3 27 8.37258 27 15V34"
              stroke="#B58E43"
              strokeWidth="2"
            />
            <circle cx="15" cy="17" r="3.5" fill="#0E0F14" />
          </svg>
          <span className="font-editorial text-[20px] font-medium tracking-[0.12em] uppercase leading-none">
            Ashvas
          </span>
        </a>

        {/* Minimal Quiet Desktop Navigation (Zero Coordinates, Zero Clutter) */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="minimal-link text-[12.5px] font-normal tracking-[0.04em] text-[#0E0F14]/75 hover:text-[#0E0F14] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center text-[#0E0F14]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Clean Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-[rgba(14,15,20,0.1)] bg-[#F2EEE6] px-6 py-6 space-y-5">
          <div className="flex flex-col divide-y divide-[rgba(14,15,20,0.08)]">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 font-editorial text-2xl text-[#0E0F14]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 text-xs text-[#6C6D74]">
            <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phoneDisplay}</a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to inquire about styling an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0E0F14] font-medium underline underline-offset-4"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
