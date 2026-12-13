import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUp, BookOpen } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-[#4338CA] dark:bg-[#818CF8] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
}

export function AnimatedCounter({ value, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  priority = false,
  caption,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className={`relative overflow-hidden bg-[#F1F5F9] dark:bg-[#161B29] ${className}`}>
      {!hasError ? (
        <>
          <motion.img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className={imgClassName}
          />
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 1 }}
              whileInView={{ scaleY: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="absolute inset-0 origin-top bg-[#EEF2FF] dark:bg-[#131724] pointer-events-none"
            />
          )}
        </>
      ) : (
        <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] dark:from-[#131724] dark:to-[#0B0E17]">
          <BookOpen className="w-8 h-8 text-[#4B5563] dark:text-[#9CA3AF] mb-3" />
          <p className="text-sm font-medium text-[#1F2937] dark:text-[#D1D5DB] max-w-xs">{alt}</p>
        </div>
      )}
      {caption && (
        <div className="sr-only">{caption}</div>
      )}
    </div>
  );
}

interface EditorialMarqueeProps {
  items: string[];
}

export function EditorialMarquee({ items }: EditorialMarqueeProps) {
  const sequence = [...items, ...items];

  return (
    <div
      aria-label="Academic focus disciplines"
      className="w-full overflow-hidden border-b border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#0F1320] py-3.5"
    >
      <div className="flex w-max animate-editorial-marquee">
        {sequence.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-6 text-xs tracking-[0.18em] uppercase font-semibold text-[#4B5563] dark:text-[#9CA3AF] whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-[#4338CA] dark:text-[#818CF8] text-xs select-none"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-[#E5E7EB] dark:border-[#242B3D] bg-white/95 dark:bg-[#131724]/95 backdrop-blur-md text-xs font-semibold text-[#111827] dark:text-[#F3F4F6] shadow-md hover:border-[#4338CA] dark:hover:border-[#818CF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338CA] dark:focus-visible:ring-[#818CF8]"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#4338CA] dark:text-[#818CF8]" aria-hidden="true" />
          <span>Back to Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
