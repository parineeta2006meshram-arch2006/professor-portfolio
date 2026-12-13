import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { BackToTopButton, ScrollProgressBar } from './components/MotionPrimitives';
import { HeroSection } from './components/HeroSection';
import { AboutAndPhilosophy } from './components/AboutAndPhilosophy';
import { ResearchAndAchievements } from './components/ResearchAndAchievements';
import { StudentCornerAndContact } from './components/StudentCornerAndContact';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('prof-portfolio-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (document.documentElement.classList.contains('dark')) return 'dark';
  } catch {
    // ignore storage access issues
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('prof-portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const observedIds = [...NAV_SECTIONS.map((s) => s.id), 'philosophy', 'achievements'];
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'philosophy') {
            setActiveSection('expertise');
          } else if (id === 'achievements') {
            setActiveSection('research');
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827] dark:bg-[#0B0E17] dark:text-[#F3F4F6] transition-colors duration-200">
        <ScrollProgressBar />
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeSection={activeSection}
        />
        <main>
          <HeroSection />
          <AboutAndPhilosophy />
          <ResearchAndAchievements />
          <StudentCornerAndContact />
        </main>
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
