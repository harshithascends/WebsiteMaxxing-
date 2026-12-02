'use client';

import { useCallback, useState } from 'react';
import { Masthead } from '@/components/Masthead';
import { PearlThreadIntro } from '@/components/PearlThreadIntro';
import { Hero } from '@/components/Hero';

export default function HomePage() {
  const [replayNonce, setReplayNonce] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setHeroReady(false);
    setReplayNonce((n) => n + 1);
  }, []);

  return (
    <>
      <PearlThreadIntro
        replayNonce={replayNonce}
        onRevealStart={handleRevealStart}
        onComplete={handleIntroComplete}
      />

      <Masthead />

      <main>
        <Hero ready={heroReady} onReplayIntro={handleReplayIntro} />

        {/* Quiet Editorial Runway so Lenis + GSAP ScrollTrigger Parallax Can Be Tested Live */}
        <section
          aria-label="Scroll preview checkpoint"
          className="border-t border-[rgba(11,16,38,0.14)] bg-[#EAE1D3] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-9 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-editorial-mono text-[10.5px] tracking-[0.22em] uppercase text-[#856322]">
                Milestone 01 · The Pearl Thread &amp; Editorial Hero
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.02] text-[#0B1026]">
                Editorial scroll sections, Opening Lotus Planner, SVG paper grain &amp;
                morphing cursor come next.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#64697D]">
              Swipe or tap to string the pearls in the intro (or wait 3 seconds for
              auto-play), then hit &ldquo;Replay Pearl Thread&rdquo; in the bottom-right
              hero rail anytime to rewatch it.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
