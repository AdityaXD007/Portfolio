'use client';

import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'About', to: 'about' },
  { name: 'Contact', to: 'contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-200 px-6',
        scrolled
          ? 'bg-[#F4F6F5] border-b border-[#D5DEDC] py-3.5'
          : 'bg-[#F4F6F5]/95 border-b border-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          to="hero"
          smooth={true}
          className="cursor-pointer flex items-center gap-2.5 text-[#10263A]"
          onSetActive={() => setActiveSection('hero')}
        >
          <span className="font-heading text-2xl tracking-[0.03em] uppercase leading-none">
            Aditya<span className="text-[#C9752B]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.to} className="relative">
              <Link
                to={link.to}
                smooth={true}
                spy={true}
                offset={-76}
                onSetActive={() => setActiveSection(link.to)}
                className={cn(
                  'relative text-sm font-medium transition-colors cursor-pointer py-1',
                  activeSection === link.to
                    ? 'text-[#C9752B]'
                    : 'text-[#56697A] hover:text-[#10263A]'
                )}
              >
                {link.name}
                {activeSection === link.to && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#C9752B]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            </div>
          ))}

          <Link
            to="contact"
            smooth={true}
            offset={-76}
            className="bg-[#10263A] hover:bg-[#C9752B] text-[#F4F6F5] px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer"
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="p-2 text-[#10263A] hover:text-[#C9752B] transition-colors cursor-pointer"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#F4F6F5] border-b border-[#D5DEDC] overflow-hidden mt-3 -mx-6 px-6"
          >
            <div className="flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  offset={-76}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-base font-medium transition-colors cursor-pointer',
                    activeSection === link.to
                      ? 'text-[#C9752B]'
                      : 'text-[#10263A] hover:text-[#C9752B]'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex gap-5 pt-4 border-t border-[#D5DEDC]">
                <a
                  href="https://github.com/AdityaXD007"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-[#56697A] hover:text-[#10263A] transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/aditya-karki-5b3b3a1a5"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-[#56697A] hover:text-[#10263A] transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:karkikaaditya12345@gmail.com"
                  aria-label="Email"
                  className="text-[#56697A] hover:text-[#10263A] transition-colors"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
