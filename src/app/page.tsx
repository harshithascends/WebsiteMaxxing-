'use client';

import { useCallback, useState } from 'react';
import { Masthead } from '@/components/Masthead';
import { IntroCurtain } from '@/components/IntroCurtain';
import { Hero } from '@/components/Hero';

export default function HomePage() {
  const [introKey, setIntroKey] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setHeroReady(false);
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <>
      <IntroCurtain
        key={introKey}
        playKey={introKey}
        onRevealStart={handleRevealStart}
        onComplete={handleIntroComplete}
      />

      <Masthead />

      <main>
        <Hero ready={heroReady} onReplayIntro={handleReplayIntro} />

        {/* Quiet Editorial Runway so Lenis + GSAP ScrollTrigger Parallax Can Be Tested Live */}
        <section
          aria-label="Scroll preview checkpoint"
          className="border-t border-[rgba(20,16,12,0.14)] bg-[#EBE3D5] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-9 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-editorial-mono text-[10.5px] tracking-[0.22em] uppercase text-[#855710]">
                Milestone 01 · Hero &amp; Intro Curtain Preview
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.02] text-[#14100C]">
                Editorial scroll sections, Opening Lotus Planner, SVG grain &amp;
                morphing cursor come next.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#6E655D]">
              Scroll up and down to test Lenis inertia and GSAP ScrollTrigger parallax,
              tap anywhere in the hero sky for live cold-pyro firecrackers, or hit
              &ldquo;Replay Intro&rdquo; in the bottom-right hero rail.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
