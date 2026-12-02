import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { AshvasEmblem } from './AshvasEmblem';
import { BRAND, buildWhatsAppUrl } from '../data/ashvas';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Lotus Planner', href: '#planner', highlight: true },
  { label: 'Studio', href: '#studio' },
  { label: 'FAQs', href: '#faqs' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const overHero = !scrolled && !menuOpen;

  return (
    <header
      style={overHero ? undefined : { backgroundColor: '#FAF7F2' }}
      className={`fixed inset-x-0 top-0 z-50 isolate transition-colors duration-300 ${
        overHero
          ? 'bg-obsidian/50 backdrop-blur-md border-b border-alabaster/10 text-alabaster'
          : 'bg-alabaster border-b border-champagne/30 text-obsidian shadow-[0_6px_28px_rgba(22,19,17,0.08)]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 sm:px-8 lg:px-10">
        <a
          href="#top"
          aria-label="Ashvas Events — Back to top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-md"
        >
          <AshvasEmblem tone={overHero ? 'light' : 'dark'} />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-1.5 text-[12.5px] font-medium tracking-[0.14em] uppercase transition-colors ${
                link.highlight
                  ? overHero
                    ? 'rounded-full border border-champagne-light/45 bg-champagne/15 px-3.5 py-1.5 text-champagne-light hover:bg-champagne/25'
                    : 'rounded-full border border-champagne/45 bg-champagne/12 px-3.5 py-1.5 text-champagne-dark hover:bg-champagne/22'
                  : overHero
                    ? 'text-alabaster/90 hover:text-champagne-light'
                    : 'text-obsidian/80 hover:text-champagne-dark'
              }`}
            >
              {link.highlight && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
              {link.label}
            </a>
          ))}

          <a
            href={buildWhatsAppUrl(
              'Hello Ashvas Events! I would like to inquire about event decor in Hyderabad.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-all ${
              overHero
                ? 'bg-alabaster text-obsidian hover:bg-champagne-light'
                : 'bg-obsidian text-alabaster hover:bg-champagne-dark'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#planner"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
              overHero
                ? 'bg-champagne-light text-obsidian'
                : 'bg-obsidian text-alabaster'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Plan
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              overHero
                ? 'border-alabaster/25 bg-obsidian/40 text-alabaster'
                : 'border-champagne/35 bg-cream text-obsidian'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Solid Drawer (Zero Bleed-Through) */}
      {menuOpen && (
        <div className="lg:hidden border-t border-champagne/25 bg-alabaster text-obsidian shadow-2xl">
          <div className="mx-auto max-w-[1280px] px-6 py-7 space-y-6">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-champagne/20">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl text-obsidian hover:text-champagne-dark transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    {link.label}
                    {link.highlight && (
                      <span className="rounded-full bg-champagne/18 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-champagne-dark">
                        Interactive
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-xs text-champagne-dark">→</span>
                </a>
              ))}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello Ashvas Events! I would like to discuss styling an upcoming ceremony in Hyderabad.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3.5 text-sm font-medium text-alabaster"
              >
                <MessageCircle className="h-4 w-4 text-champagne-light" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne/45 bg-cream px-5 py-3.5 text-sm font-medium text-obsidian"
              >
                <Phone className="h-4 w-4 text-champagne-dark" />
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
