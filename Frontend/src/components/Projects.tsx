'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Video,
  GraduationCap,
  ArrowRight,
  Gamepad2,
  Users,
  Spade,
  RefreshCw,
  Trophy,
  Dice5,
  Zap,
  Crown,
} from 'lucide-react';
import { GithubIcon as Github } from './Icons';

interface ProjectFeature {
  icon: React.ReactNode;
  text: string;
}

interface ProjectData {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  links: { github?: string; live?: string };
  features: ProjectFeature[];
  badge?: string;
}

const projects: ProjectData[] = [
  {
    title: 'SkillSwap',
    description:
      'A peer-to-peer skill exchange platform built with a focus on real-time communication and secure transactions.',
    longDescription:
      'Features include JWT-based authentication, real-time chat using WebSockets, integrated video calling for sessions using WebRTC, and payment gateway integration through Khalti and Stripe.',
    image: '/assets/skillswap.png',
    tech: ['Django', 'React', 'WebSockets', 'WebRTC', 'PostgreSQL', 'TailwindCSS'],
    links: {
      github: 'https://github.com/AdityaXD007/Aditya_Karki_SkillSwap',
    },
    features: [
      { icon: <MessageSquare size={15} />, text: 'Real-time Chat' },
      { icon: <Video size={15} />, text: 'Video Calls' },
      { icon: <ShieldCheck size={15} />, text: 'Secure Payments' },
    ],
    badge: 'Final Year Project',
  },
  {
    title: 'Cheater Ludo',
    description:
      'An interactive Ludo game with a cheating-based gameplay concept designed for an entertaining multiplayer experience.',
    longDescription:
      'Combines classic board gameplay with a unique cheating mechanic, player turn management, dice rolling, token movement, and winner detection.',
    image: '/assets/cheaterludo.png',
    tech: ['Flutter', 'Flame Engine'],
    links: {
      live: 'https://play.google.com/store/apps/details?id=com.techeverest.cheaterludo',
    },
    features: [
      { icon: <Dice5 size={15} />, text: 'Dice Rolling' },
      { icon: <Gamepad2 size={15} />, text: 'Interactive Gameplay' },
      { icon: <Users size={15} />, text: 'Multiplayer Gameplay' },
      { icon: <Zap size={15} />, text: 'Cheating Mechanic' },
      { icon: <Crown size={15} />, text: 'Winner Detection' },
    ],
  },
  {
    title: 'Teen Patti Tracker',
    description:
      'An interactive Teen Patti card game designed with a clean interface and smooth multiplayer gameplay.',
    longDescription:
      'Includes game room management, player turns, card handling, betting mechanics, real-time game state management, and a responsive interface.',
    image: '/assets/teenpatti.png',
    tech: ['React', 'Node.js', 'Express', 'Socket.IO', 'MongoDB'],
    links: {
      live: 'https://play.google.com/store/apps/details?id=com.techeverest.teenpattitracker',
    },
    features: [
      { icon: <Gamepad2 size={15} />, text: 'Interactive Gameplay' },
      { icon: <Users size={15} />, text: 'Multiplayer Support' },
      { icon: <Spade size={15} />, text: 'Teen Patti Card System' },
      { icon: <RefreshCw size={15} />, text: 'Real-time Game State' },
      { icon: <Trophy size={15} />, text: 'Winner Detection' },
    ],
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 border-t border-[#D5DEDC]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-2">
              Selected Work
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-normal text-4xl sm:text-5xl uppercase tracking-[0.02em] text-[#10263A] mb-3"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-[#56697A] max-w-xl"
            >
              A selection of recent full-stack and mobile projects, showcasing system
              architecture, interface design, and fully functional applications.
            </motion.p>
          </div>

          <motion.a
            href="https://github.com/AdityaXD007"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#10263A] hover:text-[#C9752B] font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            View more on GitHub
            <ArrowRight size={16} aria-hidden="true" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 gap-10">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#D5DEDC] hover:border-[#C9752B]/60 p-6 md:p-10 rounded-2xl transition-colors"
            >
              {/* Project Image */}
              <div className="lg:col-span-7">
                <div className="aspect-video rounded-xl overflow-hidden bg-[#EAEFED] border border-[#D5DEDC]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Mobile features */}
                <div className="flex lg:hidden flex-wrap gap-2 mt-5">
                  {project.features.map((feat) => (
                    <div
                      key={feat.text}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#10263A] bg-[#F4F6F5] px-3 py-1.5 rounded-md border border-[#D5DEDC]"
                    >
                      <span className="text-[#C9752B]">{feat.icon}</span>
                      {feat.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                {project.badge && (
                  <div className="inline-flex items-center gap-1.5 mb-3 bg-[#C9752B]/10 text-[#C9752B] px-3 py-1 rounded-md border border-[#C9752B]/25 w-fit">
                    <GraduationCap size={14} aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      {project.badge}
                    </span>
                  </div>
                )}

                <h3 className="font-heading font-normal text-3xl sm:text-4xl uppercase tracking-[0.02em] text-[#10263A] group-hover:text-[#C9752B] transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-[#10263A] text-base mb-3 leading-relaxed">
                  {project.description}
                </p>
                <p className="text-[#56697A] text-sm mb-6 leading-relaxed">
                  {project.longDescription}
                </p>

                <div className="hidden lg:flex flex-wrap gap-2 mb-6">
                  {project.features.map((feat) => (
                    <div
                      key={feat.text}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#10263A] bg-[#F4F6F5] px-3 py-1.5 rounded-md border border-[#D5DEDC]"
                    >
                      <span className="text-[#C9752B]">{feat.icon}</span>
                      {feat.text}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-7">
                  {project.tech.map((t, i) => (
                    <span
                      key={t}
                      className="text-xs font-semibold uppercase tracking-wider text-[#56697A]"
                    >
                      {t}
                      {i !== project.tech.length - 1 && (
                        <span className="ml-3 text-[#D5DEDC]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#10263A] hover:bg-[#C9752B] text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      Preview
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#10263A] hover:bg-[#C9752B] text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
                    >
                      <Github size={16} aria-hidden="true" />
                      View Repository
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
