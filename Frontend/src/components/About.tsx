'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: <Code2 size={20} className="text-[#C9752B]" />,
    title: 'Clean Code',
    description:
      'Writing maintainable, scalable, and well-documented code is my priority.',
  },
  {
    icon: <Cpu size={20} className="text-[#C9752B]" />,
    title: 'Backend Power',
    description:
      'Designing robust APIs and secure database architectures with Django.',
  },
  {
    icon: <Globe size={20} className="text-[#C9752B]" />,
    title: 'Frontend Craft',
    description:
      'Creating responsive and interactive user interfaces using React and TypeScript.',
  },
  {
    icon: <Rocket size={20} className="text-[#C9752B]" />,
    title: 'Fast Delivery',
    description:
      'Focusing on performance and efficient development workflows.',
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="pt-24 pb-12 px-6 border-t border-[#D5DEDC]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-2">
              About
            </p>
            <h2 className="font-heading font-normal text-4xl sm:text-5xl uppercase tracking-[0.02em] text-[#10263A] mb-6 leading-[1.02]">
              Transforming Ideas into Digital Reality
            </h2>

            <div className="space-y-5 text-[#56697A] text-base leading-relaxed">
              <p>
                I am a{' '}
                <span className="text-[#10263A] font-medium">Full Stack Developer</span>{' '}
                with a strong passion for technology, problem-solving, and building
                real-world applications. My journey in development started with curiosity
                and has grown into hands-on experience developing modern web and mobile
                applications.
              </p>
              <p>
                I work with{' '}
                <span className="text-[#10263A] font-medium">
                  Django, React, and Next.js
                </span>{' '}
                for web development, along with{' '}
                <span className="text-[#10263A] font-medium">
                  Flutter and React Native
                </span>{' '}
                for mobile applications. I enjoy bridging the gap between reliable backend
                systems and clean, intuitive user interfaces. Whether it&apos;s designing
                database structures, building REST APIs, developing responsive interfaces,
                or creating mobile experiences, I bring the same attention to detail to
                every part of the application.
              </p>
              <p>
                My goal is to build software that is{' '}
                <span className="text-[#10263A] font-medium">
                  functional, scalable, secure, and enjoyable
                </span>{' '}
                to use. I enjoy turning ideas into practical solutions, working in
                collaborative environments, and continuously learning new technologies and
                development practices to improve the products I build.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full"
          >
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#D5DEDC] hover:border-[#C9752B]/60 p-7 rounded-xl transition-colors"
              >
                <div className="p-2.5 bg-[#F4F6F5] border border-[#D5DEDC] rounded-lg inline-flex mb-4">
                  {item.icon}
                </div>
                <h3 className="font-heading font-normal text-xl uppercase tracking-[0.02em] mb-2 text-[#10263A]">
                  {item.title}
                </h3>
                <p className="text-[#56697A] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
