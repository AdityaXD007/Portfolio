'use client';

import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Mobile',
    skills: ['Flutter', 'React Native'],
  },
  {
    title: 'Backend',
    skills: ['Django', 'Django REST Framework'],
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'Postman', 'Linux', 'AWS (Basic)', 'Firebase'],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="pt-12 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-2">
            Skills
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-normal text-3xl sm:text-4xl uppercase tracking-[0.02em] text-[#10263A] mb-2"
          >
            Technical Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-[#56697A] max-w-2xl"
          >
            Tools and technologies I use to design, build, and ship web and mobile
            applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white border border-[#D5DEDC] p-6 rounded-xl"
            >
              <h3 className="font-heading font-normal text-lg uppercase tracking-[0.03em] mb-4 text-[#10263A] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9752B]" aria-hidden="true" />
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-[#F4F6F5] border border-[#D5DEDC] text-xs text-[#10263A] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current Focus */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-8 p-6 sm:p-7 rounded-xl bg-white border border-[#D5DEDC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-1">
              Current Focus
            </p>
            <p className="text-sm sm:text-base text-[#10263A]">
              Deepening my knowledge in microservices architecture and Kubernetes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <span className="px-3 py-1 rounded bg-[#F4F6F5] border border-[#D5DEDC] text-xs font-medium text-[#56697A]">
              Microservices
            </span>
            <span className="px-3 py-1 rounded bg-[#F4F6F5] border border-[#D5DEDC] text-xs font-medium text-[#56697A]">
              Kubernetes
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
