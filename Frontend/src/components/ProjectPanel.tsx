'use client';

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectPanelItem {
  title: string;
  label?: string;
  description: string;
  image: string;
  stack: string[];
  links: Array<{ label: string; href: string }>;
}

export const FEATURED_PROJECT_PANEL: ProjectPanelItem = {
  title: 'SkillSwap',
  label: 'Final Year Project',
  description:
    'Peer-to-peer skill exchange platform with real-time WebSocket chat, WebRTC video calls, and Khalti & Stripe payments.',
  image: '/assets/skillswap.png',
  stack: ['Django', 'React', 'WebSockets', 'WebRTC', 'PostgreSQL', 'TailwindCSS'],
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/AdityaXD007/Aditya_Karki_SkillSwap',
    },
  ],
};

export interface ProjectPanelProps {
  project: ProjectPanelItem;
  index: string;
  tone?: 'mist' | 'water';
}

const ProjectPanel: React.FC<ProjectPanelProps> = ({
  project,
  index,
  tone = 'mist',
}) => {
  const panelRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [15, 0]);
  const rotateY = useTransform(smoothProgress, [0, 1], [-9, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const translateY = useTransform(smoothProgress, [0, 1], [36, 0]);

  const isMist = tone === 'mist';

  return (
    <section
      id={index === '01' ? 'projects' : undefined}
      ref={panelRef}
      aria-label={`Project ${index}: ${project.title}`}
      className={
        isMist
          ? 'w-full bg-[#E9EEEC] text-[#0E2A2F] py-24 sm:py-32'
          : 'w-full bg-[#0E2A2F] text-[#E9EEEC] py-24 sm:py-32'
      }
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* Top index bar */}
        <div
          className={`mb-10 flex items-center justify-between border-b pb-4 text-xs font-semibold uppercase tracking-[0.22em] ${
            isMist
              ? 'border-[#0E2A2F]/15 text-[#7C918F]'
              : 'border-[#7C918F]/25 text-[#7C918F]'
          }`}
        >
          <span className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#F2A900]" aria-hidden="true" />
            <span>{index} / Selected Work</span>
          </span>
          {project.label && <span>{project.label}</span>}
        </div>

        {/* Full-width screenshot in a tilted 3D frame that straightens on scroll into view */}
        <div className="mb-12 [perspective:1600px]">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    scale,
                    y: translateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="w-full origin-center will-change-transform"
          >
            <div
              className={`overflow-hidden p-2 sm:p-3.5 ${
                isMist
                  ? 'bg-[#0E2A2F] shadow-[0_28px_60px_-24px_rgba(14,42,47,0.38)]'
                  : 'bg-[#16383E] border border-[#7C918F]/25'
              }`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E2A2F]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} application screenshot`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Project details row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2 className="font-heading font-normal text-[clamp(3.2rem,8vw,6.2rem)] uppercase leading-[0.88] tracking-[0.01em]">
              {project.title}
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <p
              className={`text-base leading-relaxed sm:text-lg ${
                isMist ? 'text-[#0E2A2F]/85' : 'text-[#E9EEEC]/85'
              }`}
            >
              {project.description}
            </p>

            <div className="flex flex-col justify-between gap-5 border-t border-[#7C918F]/30 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7C918F]">
                {project.stack.join(' / ')}
              </p>

              <div className="flex flex-wrap items-center gap-6 shrink-0">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border-b-2 border-[#F2A900] pb-1 text-sm font-semibold transition-colors ${
                      isMist
                        ? 'text-[#0E2A2F] hover:text-[#7C918F]'
                        : 'text-[#E9EEEC] hover:text-[#F2A900]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectPanel;
