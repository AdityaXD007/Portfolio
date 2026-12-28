'use client';

import React, { useCallback, useEffect, useState } from 'react';
import CinematicIntro, { INTRO_SCROLL_DISTANCE } from './CinematicIntro';
import Hero from './Hero';
import ProjectPanel, { FEATURED_PROJECT_PANEL } from './ProjectPanel';

const INTRO_SESSION_KEY = 'portfolio_intro_seen_v1';

const PortfolioShell: React.FC = () => {
  const [introActive, setIntroActive] = useState<boolean>(false);
  const [introRunKey, setIntroRunKey] = useState<number>(0);

  // Play the cinematic intro once per browser session (skip automatically under reduced motion)
  useEffect(() => {
    try {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
      if (!reducedMotion && !alreadySeen) {
        setIntroActive(true);
      }
    } catch {
      setIntroActive(false);
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      window.sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroRunKey((prev) => prev + 1);
    setIntroActive(true);
  }, []);

  return (
    <div className="relative w-full bg-[#0E2A2F] text-[#E9EEEC]">
      {introActive && (
        <CinematicIntro
          key={introRunKey}
          skipTargetId="intro-end"
          onComplete={handleIntroComplete}
        />
      )}

      <div
        id="intro-end"
        className={
          introActive
            ? 'relative bg-[#0E2A2F] text-[#E9EEEC] motion-safe:sticky motion-safe:top-0'
            : 'relative bg-[#0E2A2F] text-[#E9EEEC]'
        }
      >
        <main>
          <Hero onReplayIntro={handleReplayIntro} />
          <ProjectPanel project={FEATURED_PROJECT_PANEL} index="01" />
        </main>
      </div>

      {/* Scroll runway for the fixed intro overlay (only mounted while intro is active) */}
      {introActive && (
        <div
          aria-hidden="true"
          style={{ height: INTRO_SCROLL_DISTANCE }}
          className="pointer-events-none hidden motion-safe:block"
        />
      )}
    </div>
  );
};

export default PortfolioShell;
