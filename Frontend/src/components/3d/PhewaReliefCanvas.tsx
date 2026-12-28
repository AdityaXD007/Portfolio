'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';

const PhewaReliefScene = dynamic(() => import('./PhewaReliefScene'), {
  ssr: false,
  loading: () => <StaticPhewaSvg />,
});

/**
 * Static topographic SVG fallback of Machhapuchhre's twin fishtail summit
 * and Phewa Lake ripples for reduced motion, no-WebGL devices, and initial load.
 */
const StaticPhewaSvg: React.FC = () => (
  <svg
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    className="h-full w-full select-none"
  >
    <rect width="1440" height="900" fill="#0E2A2F" />

    {/* Lower stone contour lines */}
    <g fill="none" stroke="#7C918F" strokeWidth="1.2" opacity="0.4">
      <path d="M-40 580 Q 220 510 430 480 T 720 455 T 1040 490 T 1480 575" />
      <path d="M40 560 Q 280 485 470 445 T 720 415 T 990 455 T 1400 555" />
      <path d="M130 540 Q 340 460 510 410 T 720 375 T 950 420 T 1310 535" />
      <path d="M220 520 Q 390 435 545 380 T 720 340 T 910 385 T 1220 515" />
    </g>

    {/* Mid mist contour lines */}
    <g fill="none" stroke="#E9EEEC" strokeWidth="1.2" opacity="0.45">
      <path d="M320 490 Q 470 390 585 330 L 670 315 L 720 345 L 780 300 L 875 340 Q 980 400 1120 485" />
      <path d="M410 455 Q 530 355 615 295 L 675 280 L 722 318 L 785 262 L 850 308 Q 935 365 1040 450" />
      <path d="M490 415 Q 575 325 640 265 L 680 250 L 722 292 L 788 228 L 835 275 Q 895 335 965 410" />
    </g>

    {/* Twin fishtail summit contours in marigold */}
    <g fill="none" stroke="#F2A900" strokeWidth="1.4" opacity="0.85">
      <path d="M565 360 L 655 232 L 690 218 L 724 268 L 786 192 L 822 238 L 895 355" />
      <path d="M615 305 L 672 204 L 700 235 L 724 252 L 788 168 L 814 212 L 855 300" />
      <path d="M648 258 L 678 192 L 706 226 M754 222 L 789 152 L 808 196" />
    </g>

    {/* Phewa Lake horizontal reflection ripples */}
    <g fill="none" strokeLinecap="round">
      <line x1="160" y1="600" x2="1280" y2="600" stroke="#7C918F" strokeWidth="1" opacity="0.32" />
      <line x1="420" y1="635" x2="1020" y2="635" stroke="#E9EEEC" strokeWidth="1.2" opacity="0.25" />
      <line x1="540" y1="668" x2="900" y2="668" stroke="#F2A900" strokeWidth="1.4" opacity="0.35" />
      <line x1="480" y1="704" x2="960" y2="704" stroke="#E9EEEC" strokeWidth="1.1" opacity="0.22" />
      <line x1="590" y1="742" x2="850" y2="742" stroke="#F2A900" strokeWidth="1.2" opacity="0.28" />
      <line x1="360" y1="782" x2="1080" y2="782" stroke="#7C918F" strokeWidth="1" opacity="0.2" />
    </g>
  </svg>
);

const PhewaReliefCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  const capabilities = useDeviceCapabilities();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Pause R3F loop whenever the hero leaves the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track subtle cursor tilt on pointer-capable devices
  useEffect(() => {
    if (capabilities.prefersReducedMotion || !capabilities.webGLAvailable) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [capabilities.prefersReducedMotion, capabilities.webGLAvailable]);

  const useStaticFallback =
    !mounted || capabilities.prefersReducedMotion || !capabilities.webGLAvailable;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0E2A2F]"
    >
      {useStaticFallback ? (
        <StaticPhewaSvg />
      ) : (
        <PhewaReliefScene isVisible={isVisible} pointerRef={pointerRef} />
      )}

      {/* Subtle legibility vignette so hero headline reads effortlessly over the relief */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,42,47,0.45) 0%, rgba(14,42,47,0.12) 45%, rgba(14,42,47,0.78) 100%)',
        }}
      />
    </div>
  );
};

export default PhewaReliefCanvas;
