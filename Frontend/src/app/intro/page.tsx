import type { Metadata } from 'next';
import CinematicIntro from '@/components/CinematicIntro';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Cinematic Intro | Aditya Karki',
  description: 'Scroll-controlled cinematic video introduction.',
};

export default function IntroRoutePage() {
  return (
    <div className="relative w-full bg-[#0F172A] text-[#E2E8F0]">
      <CinematicIntro skipTargetId="intro-end" />

      <div
        id="intro-end"
        className="relative bg-[#0F172A] text-[#E2E8F0] motion-safe:-mt-[100dvh]"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
