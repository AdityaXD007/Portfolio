'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

let activeLenis: Lenis | null = null;

export function scrollToTarget(target: HTMLElement, immediate = false): void {
  if (activeLenis) {
    activeLenis.scrollTo(target, { immediate });
    return;
  }
  target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
}

export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    const teardown = () => {
      if (onTick) {
        gsap.ticker.remove(onTick);
        onTick = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      activeLenis = null;
    };

    const setup = () => {
      teardown();
      if (query.matches) return;

      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });
      activeLenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    };

    setup();
    query.addEventListener('change', setup);

    return () => {
      query.removeEventListener('change', setup);
      teardown();
    };
  }, []);

  return null;
}
