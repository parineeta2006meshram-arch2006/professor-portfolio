import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Check, ChevronDown, Copy, Search, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  PORTFOLIO_ASSETS,
  PUBLICATIONS,
  PublicationItem,
  RESEARCH_INTERESTS,
} from '../data/professorData';
import { EDITORIAL_EASE, ResilientImage, Reveal } from './MotionPrimitives';

type PubCategory = 'All' | 'Journal' | 'Conference' | 'Books & Patents';

export function ResearchAndAchievements() {
  const [category, setCategory] = useState<PubCategory>('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(PUBLICATIONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: PubCategory[] = ['All', 'Journal', 'Conference', 'Books & Patents'];

  const filteredPublications = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesCategory = category === 'All' || pub.category === category;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        String(pub.year).includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const handleCopyBibtex = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId((curr) => (curr === pub.id ? null : curr)), 2200);
    } catch {
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId((curr) => (curr === pub.id ? null : curr)), 2200);
    }
  };

  return (
    <>
      {/* SECTION 5: RESEARCH AND PUBLICATIONS */}
      <section
        id="research"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0F1320] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  04. Research &amp; Scholarship
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Systems &amp; Machine Intelligence Laboratory
                </h2>
              </div>
              <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-sm">
                Selected peer-reviewed monographs, journal articles, patents, and reproducible hardware testbeds.
              </p>
            </div>
          </Reveal>

          {/* Research Spotlight Split: Interests + Lab Photograph */}
          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <figure className="p-2.5 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724]">
                  <ResilientImage
                    src={PORTFOLIO_ASSETS.researchLab}
                    alt="University embedded systems and edge machine intelligence research laboratory with students and hardware test benches"
                    className="aspect-[4/3] w-full rounded-xl"
                  />
                  <figcaption className="mt-3 px-1 flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    <span className="font-serif italic">
                      Embedded Intelligence &amp; Hardware Profiling Bench
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">Fig. 03</span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                    Primary Research Agenda
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                    Our laboratory investigates the full stack between statistical learning and bare-metal silicon—verifying how intelligence can operate reliably within milliwatt power budgets and noisy real-world networks.
                  </p>
                </div>

                <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433] border-y border-[#E5E7EB] dark:border-[#1E2433]">
                  {RESEARCH_INTERESTS.map((interest, idx) => (
                    <div key={interest} className="py-3.5 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#4338CA] dark:text-[#818CF8] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm font-medium text-[#111827] dark:text-[#E5E7EB]">
                        {interest}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Publications Archive */}
          <div className="space-y-6 pt-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  Selected Publications &amp; Patents
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                  Showing {filteredPublications.length} of {PUBLICATIONS.length} representative works
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search Input */}
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#6B7280] dark:text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by title, venue, year..."
                    aria-label="Filter publications"
                    className="w-full sm:w-64 h-10 pl-9 pr-8 rounded-xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] text-xs text-[#111827] dark:text-[#F3F4F6] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#4338CA] dark:focus:ring-[#818CF8]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear publication search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] dark:hover:text-[#F3F4F6] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Category Segmented Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter publications by type"
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724]"
                >
                  {categories.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#4338CA] text-white dark:bg-[#4F46E5]'
                            : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {filteredPublications.length === 0 ? (
              <div className="p-10 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] text-center space-y-3">
                <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                  No publications match &ldquo;{query}&rdquo; in {category}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                  className="px-4 py-2 rounded-lg border border-[#D1D5DB] dark:border-[#2C344A] text-xs font-semibold text-[#111827] dark:text-[#F3F4F6] hover:border-[#4338CA] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433] border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] rounded-2xl overflow-hidden">
                {filteredPublications.map((pub) => {
                  const isOpen = expandedId === pub.id;
                  const isCopied = copiedId === pub.id;
                  return (
                    <article
                      key={pub.id}
                      className="p-5 sm:p-6 transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#171C2C]"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                            <span className="font-semibold text-[#4338CA] dark:text-[#818CF8]">
                              {pub.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{pub.year}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{pub.citations} citations</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[11px]">{pub.doi}</span>
                          </div>

                          <h4 className="font-serif text-xl sm:text-[22px] font-semibold leading-snug text-[#111827] dark:text-[#F9FAFB]">
                            {pub.title}
                          </h4>

                          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#C7CDD8]">
                            {pub.authors} —{' '}
                            <span className="italic text-[#6B7280] dark:text-[#9CA3AF]">
                              {pub.venue}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopyBibtex(pub)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E7EB] dark:border-[#242B3D] text-xs font-semibold text-[#111827] dark:text-[#E5E7EB] hover:border-[#4338CA] dark:hover:border-[#818CF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span>Copied BibTeX</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy BibTeX</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? null : pub.id)}
                            aria-expanded={isOpen}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#EEF2FF] dark:bg-[#1B2238] text-xs font-semibold text-[#4338CA] dark:text-[#A5B4FC] hover:bg-[#E0E7FF] dark:hover:bg-[#242C47] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{isOpen ? 'Hide Abstract' : 'Abstract'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 mt-4 border-t border-[#E5E7EB] dark:border-[#1E2433] text-sm leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                              {pub.abstract}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6: ACHIEVEMENTS AND EXPERIENCE */}
      <section
        id="achievements"
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E17] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  05. Recognition &amp; Service
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Honors, Grants &amp; Academic Milestones
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                <Award className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8]" aria-hidden="true" />
                <span>National &amp; International Academic Service</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 divide-y divide-[#E5E7EB] dark:divide-[#1E2433]">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-[#F8FAFC] dark:hover:bg-[#131724]/80 px-3 -mx-3 rounded-xl transition-colors">
                  <div className="md:col-span-2 flex items-center justify-between md:block">
                    <span className="font-mono text-sm font-semibold text-[#4338CA] dark:text-[#818CF8] tabular-nums">
                      {item.year}
                    </span>
                    <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] md:mt-1">
                      {item.category}
                    </div>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      {item.title}
                    </h3>
                    <div className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                      {item.organization}
                    </div>
                  </div>

                  <p className="md:col-span-6 text-sm leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
