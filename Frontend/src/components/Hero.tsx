'use client';

import React from 'react';
import { ArrowDownRight, Download, RotateCcw } from 'lucide-react';
import PhewaReliefCanvas from './3d/PhewaReliefCanvas';

export interface HeroProps {
  onReplayIntro: () => void;
}

const Hero: React.FC<HeroProps> = ({ onReplayIntro }) => {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#0E2A2F] text-[#E9EEEC]"
    >
      {/* Signature R3F relief of Phewa Lake and Machhapuchhre behind the headline */}
      <PhewaReliefCanvas />

      {/* Quiet top bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-7 sm:px-10 sm:pt-9">
        <a
          href="#hero"
          className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E9EEEC] transition-colors hover:text-[#F2A900]"
        >
          Aditya Karki
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-8">
          <a
            href="#projects"
            onClick={handleScrollToProjects}
            className="text-xs font-medium uppercase tracking-[0.18em] text-[#E9EEEC]/85 transition-colors hover:text-[#F2A900]"
          >
            Work
          </a>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#7C918F] transition-colors hover:text-[#E9EEEC]"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay intro</span>
          </button>
        </nav>
      </header>

      {/* Main hero typography over the relief */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-14 pt-24 sm:px-10 sm:pb-20">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#F2A900]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F2A900] sm:text-sm">
            Full-stack developer in Pokhara
          </p>
        </div>

        <h1 className="font-heading font-normal text-[clamp(4.4rem,15vw,13rem)] uppercase leading-[0.86] tracking-[0.01em] text-[#E9EEEC]">
          Aditya Karki
        </h1>

        <div className="mt-8 flex flex-col justify-between gap-8 border-t border-[#7C918F]/30 pt-7 md:flex-row md:items-end">
          <p className="max-w-xl text-base leading-relaxed text-[#E9EEEC]/85 sm:text-lg">
            Building web and mobile applications from backend APIs and databases to
            responsive interfaces with Django, React, Next.js, Flutter, and React Native.
          </p>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="inline-flex items-center gap-2 bg-[#F2A900] px-6 py-3.5 text-sm font-semibold text-[#0E2A2F] transition-colors hover:bg-[#E9EEEC]"
            >
              <span>Selected work</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            <a
              href="/Aditya_Karki_CV.pdf"
              download="Aditya_Karki_CV.pdf"
              className="inline-flex items-center gap-2 border border-[#7C918F]/60 px-6 py-3.5 text-sm font-semibold text-[#E9EEEC] transition-colors hover:border-[#E9EEEC] hover:bg-[#E9EEEC] hover:text-[#0E2A2F]"
            >
              <span>Download CV</span>
              <Download size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
