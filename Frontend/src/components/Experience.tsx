'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

interface TimelineItem {
  type: 'experience' | 'education';
  title: string;
  organization: string;
  date: string;
  description: string;
  skills: string[];
}

const experienceItems: TimelineItem[] = [
  {
    type: 'experience',
    title: 'Full Stack Developer',
    organization: 'Everest Technologies',
    date: 'Present',
    description:
      'Developing full-stack web and mobile applications using Django, React, Next.js, Flutter, and React Native. Working across REST APIs, authentication, database integration, UI development, and real-world application workflows.',
    skills: ['Django', 'React', 'Next.js', 'Flutter', 'React Native', 'REST API'],
  },
  {
    type: 'experience',
    title: 'Full Stack Django Developer (Intern)',
    organization: 'Xdezo Technologies',
    date: 'Completed',
    description:
      'Worked on developing end-to-end web applications using Django and React. Gained hands-on experience in backend APIs, authentication systems, and real-world project workflows.',
    skills: ['Django', 'React', 'REST API', 'Full Stack'],
  },
];

const educationItems: TimelineItem[] = [
  {
    type: 'education',
    title: 'Bachelor in Information Technology (BIT)',
    organization: 'Informatics College Pokhara',
    date: 'Completed',
    description:
      "Completed a Bachelor's degree in Information Technology with a focus on software engineering, web and mobile development, databases, and system design. Built practical skills through academic projects and real-world application development.",
    skills: ['Software Engineering', 'Full Stack', 'Project Development'],
  },
  {
    type: 'education',
    title: '+2 in Science',
    organization: 'Prativa Secondary School',
    date: 'Completed',
    description:
      'Graduated with a GPA of 3.30, gaining foundational knowledge in science and analytical thinking, which sparked an interest in technology and computing.',
    skills: ['Science', 'Analytical Thinking', 'Problem Solving'],
  },
  {
    type: 'education',
    title: 'SEE (Class 10)',
    organization: 'Vindhyaswori Adarsha Boarding School',
    date: 'Completed',
    description:
      'Achieved a GPA of 3.75, building a strong academic foundation with a focus on discipline, consistency, and core subjects.',
    skills: ['Academics', 'Foundation', 'Discipline'],
  },
];

const academicPrinciples = [
  'Software Architecture',
  'Database Optimization',
  'Unit Testing',
  'Agile Methodologies',
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 border-t border-[#D5DEDC]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9752B] mb-2">
            Background
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-normal text-4xl sm:text-5xl uppercase tracking-[0.02em] text-[#10263A] mb-3"
          >
            Experience &amp; Education
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-[#56697A] max-w-2xl"
          >
            Hands-on software development experience alongside my academic foundation in
            Pokhara.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Work Experience */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-[#10263A] mb-2">
              <Briefcase size={18} className="text-[#C9752B]" aria-hidden="true" />
              <h3 className="font-heading font-normal text-2xl uppercase tracking-[0.03em]">
                Work Experience
              </h3>
            </div>

            <div className="space-y-6 border-l-2 border-[#D5DEDC] pl-6">
              {experienceItems.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="relative bg-white border border-[#D5DEDC] rounded-xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 w-2.5 h-2.5 rounded-full bg-[#C9752B] ring-4 ring-[#F4F6F5]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="font-heading font-normal text-xl uppercase tracking-[0.02em] text-[#10263A]">
                      {item.title}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#56697A] bg-[#F4F6F5] px-2.5 py-1 rounded border border-[#D5DEDC]">
                      <Calendar size={12} aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[#C9752B] mb-3">
                    {item.organization}
                  </p>

                  <p className="text-sm text-[#56697A] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded bg-[#F4F6F5] text-xs font-medium text-[#10263A] border border-[#D5DEDC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-[#10263A] mb-2">
              <GraduationCap size={18} className="text-[#C9752B]" aria-hidden="true" />
              <h3 className="font-heading font-normal text-2xl uppercase tracking-[0.03em]">
                Education
              </h3>
            </div>

            <div className="space-y-6 border-l-2 border-[#D5DEDC] pl-6">
              {educationItems.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="relative bg-white border border-[#D5DEDC] rounded-xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 w-2.5 h-2.5 rounded-full bg-[#10263A] ring-4 ring-[#F4F6F5]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="font-heading font-normal text-xl uppercase tracking-[0.02em] text-[#10263A]">
                      {item.title}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#56697A] bg-[#F4F6F5] px-2.5 py-1 rounded border border-[#D5DEDC]">
                      <Calendar size={12} aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[#C9752B] mb-3">
                    {item.organization}
                  </p>

                  <p className="text-sm text-[#56697A] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded bg-[#F4F6F5] text-xs font-medium text-[#10263A] border border-[#D5DEDC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Core Engineering Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 p-8 bg-white border border-[#D5DEDC] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h3 className="font-heading font-normal text-2xl uppercase tracking-[0.02em] text-[#10263A] mb-2">
              Academic Foundation
            </h3>
            <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
              Committed to continuous learning and theoretical mastery, applying core
              software engineering principles to real-world development challenges.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 shrink-0">
            {academicPrinciples.map((principle) => (
              <div
                key={principle}
                className="flex items-center gap-2.5 text-sm font-medium text-[#10263A]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9752B]" aria-hidden="true" />
                {principle}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
