import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, GraduationCap, X } from 'lucide-react';
import {
  ACADEMIC_JOURNEY,
  EDUCATION_LIST,
  PORTFOLIO_ASSETS,
  PROFESSOR_PROFILE,
  SPECIALIZATIONS,
  SUBJECTS_TAUGHT,
  SubjectItem,
  TEACHING_PILLARS,
} from '../data/professorData';
import { EDITORIAL_EASE, ResilientImage, Reveal } from './MotionPrimitives';

type SubjectLevelFilter = 'All' | 'Undergraduate' | 'Postgraduate' | 'Elective';

export function AboutAndPhilosophy() {
  const [subjectFilter, setSubjectFilter] = useState<SubjectLevelFilter>('All');
  const [selectedSubject, setSelectedSubject] = useState<SubjectItem | null>(null);

  const filteredSubjects =
    subjectFilter === 'All'
      ? SUBJECTS_TAUGHT
      : SUBJECTS_TAUGHT.filter((s) => s.level === subjectFilter);

  const filterLevels: SubjectLevelFilter[] = [
    'All',
    'Undergraduate',
    'Postgraduate',
    'Elective',
  ];

  return (
    <>
      {/* SECTION 2: ABOUT THE PROFESSOR (Inspired by Reference Section 2 with Angled Visual Frame) */}
      <section
        id="about"
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E17] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  01. Academic Biography
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Scholarly Roots &amp; Academic Journey
                </h2>
              </div>
              <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] max-w-xs">
                {PROFESSOR_PROFILE.institution}
              </p>
            </div>
          </Reveal>

          {/* Editorial Bio + Reference-Inspired Tilted Academic Frame & Credentials */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Biography Prose & Appointments Column */}
            <Reveal className="lg:col-span-7 space-y-5" delay={0.05}>
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#111827] dark:text-[#E5E7EB] first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#4338CA] dark:first-letter:text-[#818CF8]">
                {PROFESSOR_PROFILE.bioLead}
              </p>
              {PROFESSOR_PROFILE.bioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-base leading-[1.75] text-[#4B5563] dark:text-[#C7CDD8]"
                >
                  {paragraph}
                </p>
              ))}

              {/* Academic Journey Timeline */}
              <div className="pt-6 space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  Appointments &amp; Progression
                </h3>
                <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433] border-y border-[#E5E7EB] dark:border-[#1E2433]">
                  {ACADEMIC_JOURNEY.map((item) => (
                    <div
                      key={item.period}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                    >
                      <div className="sm:col-span-4 font-mono text-xs text-[#4B5563] dark:text-[#9CA3AF] tabular-nums pt-0.5">
                        {item.period}
                      </div>
                      <div className="sm:col-span-8 space-y-1">
                        <div className="text-sm font-semibold text-[#111827] dark:text-[#F3F4F6]">
                          {item.role}
                        </div>
                        <div className="text-xs font-semibold text-[#4338CA] dark:text-[#818CF8]">
                          {item.institution}
                        </div>
                        <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed pt-1">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Column: Reference-Inspired Layered Angled Visual + Academic Credentials */}
            <Reveal className="lg:col-span-5 space-y-8" delay={0.12}>
              {/* Layered Royal-Indigo Tilted Card Showcase (Mirrors Reference Section 2) */}
              <div className="relative px-3 pt-2 pb-4">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-4 bottom-2 rounded-3xl bg-[#4338CA] dark:bg-[#4F46E5] rotate-[4deg] shadow-lg"
                />
                <div className="relative rounded-3xl overflow-hidden border-4 border-white dark:border-[#131724] shadow-xl bg-white dark:bg-[#131724] -rotate-[2deg] hover:rotate-0 transition-transform duration-300">
                  <ResilientImage
                    src={PORTFOLIO_ASSETS.seminarRoom}
                    alt="Graduate seminar table with computer science textbooks and chalkboard derivations"
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </div>

              {/* Educational Credentials Card */}
              <div className="p-6 sm:p-7 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#131724]">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1E2433]">
                  <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                    Academic Credentials
                  </h3>
                  <GraduationCap
                    className="w-5 h-5 text-[#4338CA] dark:text-[#818CF8]"
                    aria-hidden="true"
                  />
                </div>

                <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433]">
                  {EDUCATION_LIST.map((edu) => (
                    <div key={edu.degree} className="py-4 first:pt-4 last:pb-1 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                          {edu.degree}
                        </span>
                        <span className="font-mono text-xs text-[#4B5563] dark:text-[#9CA3AF] tabular-nums">
                          {edu.year}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#4338CA] dark:text-[#818CF8]">
                        {edu.field}
                      </div>
                      <div className="text-xs font-medium text-[#374151] dark:text-[#D1D5DB]">
                        {edu.institution}
                      </div>
                      <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed pt-1">
                        {edu.thesis}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPERTISE & SUBJECTS */}
      <section
        id="expertise"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0F1320] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  02. Specialization &amp; Curriculum
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Areas of Expertise &amp; Courses Taught
                </h2>
              </div>
              <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-sm">
                Select any course below to inspect core syllabus units and studio learning outcomes.
              </p>
            </div>
          </Reveal>

          {/* 4 Core Domains of Specialization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPECIALIZATIONS.map((spec, idx) => (
              <Reveal key={spec.index} delay={idx * 0.06}>
                <div className="h-full p-6 sm:p-7 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] hover:border-[#4338CA]/50 dark:hover:border-[#818CF8]/50 transition-colors duration-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="font-mono text-xs font-semibold text-[#4338CA] dark:text-[#818CF8] tabular-nums">
                      {spec.index}.
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      {spec.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                      {spec.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#1E2433] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    {spec.focus}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Interactive Filterable Course Catalog */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                Courses &amp; Studio Syllabi
              </h3>

              <div
                role="tablist"
                aria-label="Filter courses by level"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724]"
              >
                {filterLevels.map((level) => {
                  const active = subjectFilter === level;
                  return (
                    <button
                      key={level}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSubjectFilter(level)}
                      className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#4338CA] text-white dark:bg-[#4F46E5]'
                          : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filteredSubjects.map((subject) => (
                  <motion.button
                    key={subject.code}
                    layout
                    type="button"
                    onClick={() => setSelectedSubject(subject)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="group text-left p-6 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] hover:border-[#4338CA] dark:hover:border-[#818CF8] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338CA] dark:focus-visible:ring-[#818CF8]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <span className="font-mono font-semibold text-[#4338CA] dark:text-[#818CF8] tabular-nums">
                          {subject.code}
                        </span>
                        <span className="truncate">
                          {subject.level} · {subject.credits}
                        </span>
                      </div>
                      <h4 className="font-serif text-xl font-semibold text-[#111827] dark:text-[#F9FAFB] group-hover:text-[#4338CA] dark:group-hover:text-[#818CF8] transition-colors">
                        {subject.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                        {subject.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#1E2433] flex items-center justify-between text-xs font-medium text-[#111827] dark:text-[#E5E7EB]">
                      <span>{subject.semester}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#4338CA] dark:text-[#818CF8]">
                        View Syllabus
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TEACHING PHILOSOPHY */}
      <section
        id="philosophy"
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E17] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-12 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  03. Teaching Philosophy
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Cultivating Independent Thinkers, Not Framework Operators
                </h2>
                <blockquote className="py-5 border-y border-[#E5E7EB] dark:border-[#1E2433]">
                  <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#111827] dark:text-[#F3F4F6]">
                    &ldquo;An engineering lecture succeeds not when students memorize an answer, but when they learn which invariants to question when a system fails at three in the morning.&rdquo;
                  </p>
                </blockquote>
                <p className="text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                  Every course blends rigorous blackboard derivations with physical hardware debugging, collaborative code reviews, and open-ended oral defense of architectural decisions.
                </p>
              </div>

              <div className="lg:col-span-6">
                <figure className="p-2.5 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#131724]">
                  <ResilientImage
                    src={PORTFOLIO_ASSETS.researchLab}
                    alt="Students collaborating on embedded hardware boards and oscilloscopes in the engineering laboratory"
                    className="aspect-[4/3] w-full rounded-xl"
                  />
                  <figcaption className="mt-3 px-1 flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    <span className="font-serif italic">
                      Studio-Based Hardware &amp; Systems Laboratory Session
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">Fig. 02</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>

          {/* 4 Pedagogical Pillars */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {TEACHING_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.06}>
                <div className="space-y-2 pb-6 border-b border-[#E5E7EB] dark:border-[#1E2433]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#4338CA] dark:text-[#818CF8] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] dark:text-[#C7CDD8] pl-7">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course Syllabus Detail Modal */}
      <AnimatePresence>
        {selectedSubject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSubject(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="syllabus-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] font-mono tabular-nums">
                    {selectedSubject.code} · {selectedSubject.semester} · {selectedSubject.credits}
                  </div>
                  <h3
                    id="syllabus-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] dark:text-[#F9FAFB]"
                  >
                    {selectedSubject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSubject(null)}
                  aria-label="Close syllabus modal"
                  className="w-10 h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E2433] flex items-center justify-center text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                {selectedSubject.description}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-[#E5E7EB] dark:border-[#1E2433]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#4338CA] dark:text-[#818CF8]">
                  Core Syllabus Modules
                </h4>
                <ul className="space-y-2">
                  {selectedSubject.syllabusTopics.map((topic, i) => (
                    <li
                      key={topic}
                      className="flex items-baseline gap-3 text-sm text-[#111827] dark:text-[#E5E7EB]"
                    >
                      <span className="font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                        0{i + 1}.
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#0B0E17] text-xs leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                <span className="font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  Studio Outcome:{' '}
                </span>
                {selectedSubject.outcomes}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
