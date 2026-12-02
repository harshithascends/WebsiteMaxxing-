'use client';

import { useCallback, useState } from 'react';
import { Masthead } from '@/components/Masthead';
import { PearlThreadIntro } from '@/components/PearlThreadIntro';
import { Hero } from '@/components/Hero';
import { CompactWorkSection } from '@/components/CompactWorkSection';
import { ServicesIndex } from '@/components/ServicesIndex';
import { CeremonyBloomPlanner } from '@/components/CeremonyBloomPlanner';
import { MinimalFooter } from '@/components/MinimalFooter';
import { GrainAndCursor } from '@/components/GrainAndCursor';
import type { CeremonyId } from '@/data/ashvas';

export default function HomePage() {
  const [replayNonce, setReplayNonce] = useState(0);
  const [heroReady, setHeroReady] = useState(false);
  const [preselectedCeremony, setPreselectedCeremony] =
    useState<CeremonyId | null>(null);
  const [preselectNonce, setPreselectNonce] = useState(0);

  const handleRevealStart = useCallback(() => setHeroReady(true), []);
  const handleIntroComplete = useCallback(() => setHeroReady(true), []);
  const handleReplayIntro = useCallback(() => {
    setHeroReady(false);
    setReplayNonce((n) => n + 1);
  }, []);

  const handleSelectForPlanner = useCallback((id: CeremonyId) => {
    setPreselectedCeremony(id);
    setPreselectNonce((n) => n + 1);
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <PearlThreadIntro
        replayNonce={replayNonce}
        onRevealStart={handleRevealStart}
        onComplete={handleIntroComplete}
      />

      <GrainAndCursor />
      <Masthead />

      <main>
        <Hero ready={heroReady} onReplayIntro={handleReplayIntro} />
        <CompactWorkSection />
        <ServicesIndex onSelectForPlanner={handleSelectForPlanner} />
        <CeremonyBloomPlanner
          preselectedCeremony={preselectedCeremony}
          preselectNonce={preselectNonce}
        />
      </main>

      <MinimalFooter />
    </>
  );
}
