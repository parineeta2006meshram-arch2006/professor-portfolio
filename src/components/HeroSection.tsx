import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Award, BookOpen, FlaskConical, Users } from 'lucide-react';
import {
  HERO_METRICS,
  PORTFOLIO_ASSETS,
  PROFESSOR_PROFILE,
} from '../data/professorData';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialMarquee,
  ResilientImage,
} from './MotionPrimitives';

const METRIC_ICONS = [Users, BookOpen, FlaskConical, Award];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF2FF]/60 dark:from-[#0B0E17] dark:via-[#0F1320] dark:to-[#13192B]"
    >
      {/* Opening Split Hero Inspired by Reference: Portrait Left · Bold Editorial Intro Right */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Complete Uncropped Professor Portrait */}
          <div className="lg:col-span-5 order-1">
            <motion.figure
              style={prefersReduced ? undefined : { y: portraitParallaxY }}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="relative max-w-sm sm:max-w-md mx-auto lg:max-w-none"
            >
              {/* Subtle Royal-Indigo Architectural Accent Frame Behind Portrait */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -left-3 w-28 h-28 rounded-2xl bg-[#4338CA]/12 dark:bg-[#6366F1]/20 -z-0"
              />
              <div className="relative z-10 p-2 rounded-2xl border border-[#E5E7EB] dark:border-[#242B3D] bg-white dark:bg-[#131724] shadow-md">
                <ResilientImage
                  src={PORTFOLIO_ASSETS.portrait}
                  alt={`Studio portrait of ${PROFESSOR_PROFILE.name}, ${PROFESSOR_PROFILE.designation}`}
                  priority
                  className="aspect-[3/4] w-full rounded-xl"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF] px-1">
                <span className="font-serif italic text-[13px]">
                  Faculty Study · {PROFESSOR_PROFILE.office.room}
                </span>
                <span className="font-mono text-[11px] tabular-nums">Fig. 01</span>
              </figcaption>
            </motion.figure>
          </div>

          {/* Right Column: Department Heading, Name, Bio Intro & Actions */}
          <div className="lg:col-span-7 order-2 space-y-5 lg:pl-2">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-bold tracking-[0.12em] uppercase text-[#4338CA] dark:text-[#818CF8]"
            >
              <span>{PROFESSOR_PROFILE.department}</span>
              <span aria-hidden="true" className="text-[#9CA3AF]">
                ·
              </span>
              <span className="text-[#4B5563] dark:text-[#9CA3AF] font-semibold">
                {PROFESSOR_PROFILE.office.location}
              </span>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EDITORIAL_EASE }}
              className="space-y-2.5"
            >
              <h1 className="font-sans text-[clamp(2.35rem,4.7vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                {PROFESSOR_PROFILE.name}
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl font-medium text-[#374151] dark:text-[#D1D5DB] [text-wrap:balance]">
                {PROFESSOR_PROFILE.designation}
              </p>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
              className="text-base sm:text-[17px] leading-[1.7] text-[#4B5563] dark:text-[#C7CDD8] max-w-xl"
            >
              {PROFESSOR_PROFILE.tagline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#4338CA] hover:bg-[#3730A3] dark:bg-[#4F46E5] dark:hover:bg-[#6366F1] text-white text-sm font-semibold shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338CA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0E17]"
              >
                <span>View Profile</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('research')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#D1D5DB] dark:border-[#2C344A] bg-white dark:bg-[#131724] hover:border-[#4338CA] dark:hover:border-[#818CF8] text-[#111827] dark:text-[#F3F4F6] text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338CA] dark:focus-visible:ring-[#818CF8]"
              >
                <BookOpen className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8]" aria-hidden="true" />
                <span>Explore Research</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>

            {/* Quiet Academic Qualification Line */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
              className="pt-4 border-t border-[#E5E7EB] dark:border-[#1E2433] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4B5563] dark:text-[#9CA3AF]"
            >
              <span>Ph.D., IIT Bombay</span>
              <span aria-hidden="true">·</span>
              <span>M.Tech., IISc Bengaluru</span>
              <span aria-hidden="true">·</span>
              <span>Office Hours: {PROFESSOR_PROFILE.office.hours}</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Dark Atmospheric Statistics Band (Reference-Inspired Counter Strip) */}
      <div className="relative overflow-hidden border-y border-[#1E2433] bg-[#0F172A] text-white">
        <img
          src={PORTFOLIO_ASSETS.researchLab}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0E17]/95 via-[#0F172A]/85 to-[#1E1B4B]/90"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <motion.div
                key={metric.label}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                className="flex items-start gap-3.5"
              >
                <div className="mt-1 w-10 h-10 rounded-lg bg-[#4338CA]/30 border border-[#818CF8]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#A5B4FC]" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <div className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#E0E7FF]">
                    {metric.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#9CA3AF]">
                    {metric.context}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Subtle Discipline Marquee Divider */}
      <EditorialMarquee
        items={[
          'Edge Machine Intelligence',
          'Distributed Consensus',
          'RISC-V Architecture',
          'Trustworthy AI Systems',
          'First-Principles Pedagogy',
          'Undergraduate Research Mentorship',
        ]}
      />
    </section>
  );
}
