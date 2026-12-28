'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Copy } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('karkikaaditya12345@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `New Message from ${formData.name} - Portfolio`,
          from_name: 'Aditya Portfolio',
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-[#D5DEDC]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-2">
            Contact
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-normal text-4xl sm:text-5xl uppercase tracking-[0.02em] text-[#10263A] mb-3"
          >
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-[#56697A] max-w-xl text-base"
          >
            Have a project in mind or want to get in touch? Reach out directly or send a
            message below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-lg border border-[#D5DEDC] text-[#C9752B] shrink-0">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#56697A] font-semibold uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href="mailto:karkikaaditya12345@gmail.com"
                      className="text-[#10263A] hover:text-[#C9752B] font-medium text-base break-all transition-colors"
                    >
                      karkikaaditya12345@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="p-1.5 hover:bg-[#EAEFED] rounded transition-colors text-[#56697A] hover:text-[#10263A] cursor-pointer"
                      title="Copy email"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <CheckCircle2 size={16} className="text-[#C9752B]" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-lg border border-[#D5DEDC] text-[#C9752B] shrink-0">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#56697A] font-semibold uppercase tracking-wider mb-1">
                    Location
                  </p>
                  <p className="text-[#10263A] font-medium text-base">Pokhara, Nepal</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-heading font-normal text-xl uppercase tracking-[0.02em] text-[#10263A] mb-4">
                Social Profiles
              </h3>
              <div className="flex gap-3">
                {[
                  {
                    icon: <Github size={20} />,
                    href: 'https://github.com/AdityaXD007',
                    label: 'GitHub',
                  },
                  {
                    icon: <Linkedin size={20} />,
                    href: 'https://linkedin.com/in/aditya-karki-5b3b3a1a5',
                    label: 'LinkedIn',
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white rounded-lg border border-[#D5DEDC] text-[#10263A] hover:border-[#C9752B] hover:text-[#C9752B] text-sm font-medium transition-colors"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-2xl border border-[#D5DEDC]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot for spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-[#56697A] uppercase tracking-wider mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-[#F4F6F5] border border-[#D5DEDC] rounded-md px-4 py-3 text-sm text-[#10263A] placeholder:text-[#56697A]/60 focus:outline-none focus:border-[#C9752B] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-[#56697A] uppercase tracking-wider mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-[#F4F6F5] border border-[#D5DEDC] rounded-md px-4 py-3 text-sm text-[#10263A] placeholder:text-[#56697A]/60 focus:outline-none focus:border-[#C9752B] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-[#56697A] uppercase tracking-wider mb-2"
                >
                  Your Message
                </label>
                <textarea
                  required
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full bg-[#F4F6F5] border border-[#D5DEDC] rounded-md px-4 py-3 text-sm text-[#10263A] placeholder:text-[#56697A]/60 focus:outline-none focus:border-[#C9752B] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className={`w-full font-semibold py-3.5 px-6 rounded-md text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${
                  status === 'error'
                    ? 'bg-red-700 text-white'
                    : status === 'success'
                      ? 'bg-[#10263A] text-white'
                      : 'bg-[#C9752B] hover:bg-[#B06320] text-white'
                }`}
              >
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      Send Message
                      <Send size={16} aria-hidden="true" />
                    </motion.span>
                  )}
                  {status === 'loading' && (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      Sending...
                    </motion.span>
                  )}
                  {status === 'success' && (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="inline-flex items-center gap-2"
                    >
                      <CheckCircle2 size={16} aria-hidden="true" />
                      Sent Successfully
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span
                      key="error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="inline-flex items-center gap-2"
                    >
                      <AlertCircle size={16} aria-hidden="true" />
                      Error Sending
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-center mt-5 p-4 bg-[#F4F6F5] border border-[#D5DEDC] rounded-lg"
                >
                  <p className="text-sm text-[#10263A] font-medium">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
