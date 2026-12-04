'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';
import { AshvasLogo } from './AshvasLogo';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Planner', href: '#planner' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Masthead() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Tighten the bar once the page moves
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    const top = document.getElementById('top');
    const topIo = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setActive(null);
    }, { rootMargin: '-45% 0px -50% 0px' });
    if (top) topIo.observe(top);
    return () => {
      io.disconnect();
      topIo.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/97 transition-shadow duration-300 ${
        scrolled
          ? 'shadow-[0_8px_30px_rgba(150,112,29,0.12)]'
          : 'border-b border-[rgba(197,155,56,0.22)]'
      }`}
    >
      <p className="flex h-[26px] items-center justify-center bg-[#171410] px-4 text-center text-[10.5px] tracking-[0.14em] uppercase text-[#E2C16B]">
        Website demo · prepared for {BRAND.name}
      </p>

      <div
        className={`mx-auto grid max-w-[1320px] grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10 transition-[height] duration-300 ${
          scrolled ? 'h-[66px]' : 'h-[82px]'
        }`}
      >
        <a
          href="#top"
          aria-label="Ashvas Events, back to top"
          className="inline-flex items-center justify-self-start focus:outline-none"
        >
          <AshvasLogo variant="compact" tone="light" size="sm" />
        </a>

        {/* Centre pill navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full border border-[rgba(197,155,56,0.3)] bg-[#FFFDF8] p-1"
        >
          {LINKS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-[18px] py-[9px] text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#C59B38] text-white shadow-[0_4px_14px_rgba(197,155,56,0.35)]'
                    : 'text-[#433C33] hover:bg-[rgba(197,155,56,0.12)] hover:text-[#96701D]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: phone + date check */}
        <div className="hidden md:flex items-center justify-self-end gap-5">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="hidden lg:inline-flex items-center gap-2 text-[13.5px] font-medium text-[#433C33] hover:text-[#96701D] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B38]" aria-hidden="true" />
            {BRAND.phoneDisplay}
          </a>
          <a
            href="#planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#171410] px-6 py-3 text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#F4DA88] transition-colors hover:bg-[#96701D] hover:text-white"
          >
            Check my date
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full border border-[rgba(197,155,56,0.35)] text-[#171410]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[rgba(197,155,56,0.22)] bg-white px-6 py-6 space-y-5">
          <div className="flex flex-col divide-y divide-[rgba(197,155,56,0.16)]">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 font-editorial text-2xl text-[#171410] hover:text-[#96701D]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 text-xs text-[#766D60]">
            <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phoneDisplay}</a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to inquire about styling an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#96701D] font-medium underline underline-offset-4"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
