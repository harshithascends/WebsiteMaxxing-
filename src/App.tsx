import { useCallback, useEffect, useState } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CraftMarquee } from './components/CraftMarquee';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { OpeningLotusPlanner } from './components/OpeningLotusPlanner';
import { StudioStorySection } from './components/StudioStorySection';
import { GuideAndFaqSection } from './components/GuideAndFaqSection';
import { Footer } from './components/Footer';
import { buildWhatsAppUrl, type CeremonyId } from './data/ashvas';

export default function App() {
  const [preselectedCeremony, setPreselectedCeremony] =
    useState<CeremonyId | null>(null);
  const [preselectNonce, setPreselectNonce] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [hideDockForSection, setHideDockForSection] = useState(false);

  const handleSelectForPlanner = useCallback((ceremonyId: CeremonyId) => {
    setPreselectedCeremony(ceremonyId);
    setPreselectNonce((n) => n + 1);
    const plannerEl = document.getElementById('planner');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Automatically hide floating dock while inside #planner or footer so it never overlaps buttons/copy
    const plannerEl = document.getElementById('planner');
    const footerEl = document.querySelector('footer');
    const visibilityMap = new Map<Element, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilityMap.set(entry.target, entry.isIntersecting);
        }
        const anyHiddenZoneVisible = Array.from(visibilityMap.values()).some(Boolean);
        setHideDockForSection(anyHiddenZoneVisible);
      },
      { threshold: 0.08 }
    );

    if (plannerEl) observer.observe(plannerEl);
    if (footerEl) observer.observe(footerEl);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const showFloatingDock = pastHero && !hideDockForSection;

  return (
    <div className="min-h-screen bg-alabaster text-obsidian">
      <Navbar />

      <main>
        <Hero />
        <CraftMarquee />
        <ServicesSection onSelectForPlanner={handleSelectForPlanner} />
        <PortfolioSection />
        <OpeningLotusPlanner
          preselectedCeremony={preselectedCeremony}
          preselectNonce={preselectNonce}
        />
        <StudioStorySection />
        <GuideAndFaqSection />
      </main>

      <Footer />

      {/* Subtle Floating Action Pill After Hero Scroll */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 transition-all duration-300 ${
          showFloatingDock
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <a
          href="#planner"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-champagne-light/40 bg-obsidian/92 backdrop-blur-md px-4 py-3 text-xs font-semibold tracking-[0.06em] text-champagne-light shadow-[0_12px_32px_rgba(22,19,17,0.35)] hover:bg-champagne-light hover:text-obsidian transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Lotus Planner
        </a>
        <a
          href={buildWhatsAppUrl(
            'Hello Ashvas Events! I would like to inquire about event styling in Hyderabad.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Ashvas Events on WhatsApp"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne-light text-obsidian shadow-[0_12px_32px_rgba(22,19,17,0.35)] ring-2 ring-obsidian/20 hover:bg-alabaster transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
