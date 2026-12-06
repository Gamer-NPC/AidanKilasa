import {motion} from 'motion/react';
import {PROFILE, RESUME_ENTRIES} from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

const ENTRY_ACCENTS = [
  {
    period: 'text-[#DC2626] dark:text-[#F87171]',
    bar: 'bg-gradient-to-r from-[#EF4444] to-[#EC4899]',
    glow: 'hover:border-[#EF4444]/40 hover:shadow-[0_0_28px_rgba(239,68,68,0.14)]',
  },
  {
    period: 'text-[#D97706] dark:text-[#FBBF24]',
    bar: 'bg-gradient-to-r from-[#F59E0B] to-[#FB7185]',
    glow: 'hover:border-[#F59E0B]/40 hover:shadow-[0_0_28px_rgba(245,158,11,0.14)]',
  },
  {
    period: 'text-[#0891B2] dark:text-[#22D3EE]',
    bar: 'bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]',
    glow: 'hover:border-[#06B6D4]/40 hover:shadow-[0_0_28px_rgba(6,182,212,0.14)]',
  },
];

export function AboutAndResume() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      {/* About Section */}
      <motion.section
        id="about"
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.15}}
        transition={{duration: 0.5, ease: EASE}}
        className="grid grid-cols-1 gap-6 border-t border-zinc-200/80 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 dark:border-white/10"
      >
        <div className="lg:col-span-3">
          <p className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums dark:text-[#F87171]">
            01 · Profile
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            About
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 p-6 backdrop-blur-md lg:col-span-9 lg:p-8 dark:border-white/10 dark:bg-zinc-900/70 shadow-[0_0_32px_rgba(239,68,68,0.06)]">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#EF4444] via-[#EC4899] to-[#8B5CF6]" />
          <div className="space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[68ch] text-base leading-[1.75] text-zinc-700 dark:text-zinc-300"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Resume Section */}
      <section
        id="resume"
        className="grid grid-cols-1 gap-6 border-t border-zinc-200/80 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 dark:border-white/10"
      >
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE}}
          className="lg:col-span-3"
        >
          <p className="font-mono text-xs font-semibold text-[#D97706] tabular-nums dark:text-[#FBBF24]">
            02 · Track Record
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Resume
          </h2>
        </motion.div>

        <div className="space-y-4 lg:col-span-9">
          {RESUME_ENTRIES.map((entry, idx) => {
            const accent = ENTRY_ACCENTS[idx % ENTRY_ACCENTS.length];
            return (
              <motion.article
                key={`${entry.period}-${entry.title}`}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.45, delay: idx * 0.08, ease: EASE}}
                whileHover={{x: 6}}
                className={`relative grid grid-cols-1 gap-2 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 p-6 backdrop-blur-md transition-all duration-200 sm:grid-cols-12 sm:gap-6 dark:border-white/10 dark:bg-zinc-900/70 ${accent.glow}`}
              >
                <div className={`absolute inset-x-0 top-0 h-[2px] opacity-80 ${accent.bar}`} />
                <div className={`font-mono text-xs font-semibold tabular-nums sm:col-span-3 sm:pt-1 ${accent.period}`}>
                  {entry.period}
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {entry.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {entry.organization}
                  </p>
                  {entry.summary && (
                    <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">
                      {entry.summary}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
