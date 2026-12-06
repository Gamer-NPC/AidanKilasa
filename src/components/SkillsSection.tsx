import {motion} from 'motion/react';
import {Crosshair, ShieldCheck, Terminal} from 'lucide-react';
import {SKILL_GROUPS} from '../data/portfolioData';

const SKILL_ICONS: Record<string, typeof Crosshair> = {
  offensive: Crosshair,
  defensive: ShieldCheck,
  tools: Terminal,
};

const SKILL_THEMES: Record<
  string,
  {
    bar: string;
    iconBox: string;
    dot: string;
    cardHover: string;
  }
> = {
  offensive: {
    bar: 'bg-gradient-to-r from-[#EF4444] via-[#EC4899] to-[#FB7185]',
    iconBox:
      'bg-[#EF4444]/15 text-[#DC2626] shadow-[0_0_20px_rgba(239,68,68,0.22)] dark:bg-[#EF4444]/20 dark:text-[#F87171]',
    dot: 'bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.8)]',
    cardHover:
      'hover:border-[#EF4444]/60 hover:shadow-[0_0_32px_rgba(239,68,68,0.2)] dark:hover:border-[#EF4444]/60',
  },
  defensive: {
    bar: 'bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#22D3EE]',
    iconBox:
      'bg-[#06B6D4]/15 text-[#0891B2] shadow-[0_0_20px_rgba(6,182,212,0.22)] dark:bg-[#06B6D4]/20 dark:text-[#22D3EE]',
    dot: 'bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.8)]',
    cardHover:
      'hover:border-[#06B6D4]/60 hover:shadow-[0_0_32px_rgba(6,182,212,0.2)] dark:hover:border-[#22D3EE]/60',
  },
  tools: {
    bar: 'bg-gradient-to-r from-[#F59E0B] via-[#EA580C] to-[#FBBF24]',
    iconBox:
      'bg-[#F59E0B]/15 text-[#D97706] shadow-[0_0_20px_rgba(245,158,11,0.22)] dark:bg-[#F59E0B]/20 dark:text-[#FBBF24]',
    dot: 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.8)]',
    cardHover:
      'hover:border-[#F59E0B]/60 hover:shadow-[0_0_32px_rgba(245,158,11,0.2)] dark:hover:border-[#FBBF24]/60',
  },
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function SkillsSection() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <section
        id="skills"
        className="grid grid-cols-1 gap-8 border-t border-zinc-200/80 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 dark:border-white/10"
      >
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE}}
          className="lg:col-span-3"
        >
          <p className="font-mono text-xs font-semibold text-[#0891B2] tabular-nums dark:text-[#22D3EE]">
            03 · Capabilities
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Skills
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Web application penetration testing, API security assessment, and offensive tooling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-9">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[group.id] ?? Terminal;
            const theme = SKILL_THEMES[group.id] ?? SKILL_THEMES.offensive;
            return (
              <motion.article
                key={group.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.45, delay: idx * 0.08, ease: EASE}}
                whileHover={{y: -5}}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-6 backdrop-blur-md transition-all duration-200 dark:border-white/10 dark:bg-zinc-900/75 ${theme.cardHover}`}
              >
                <div className={`absolute inset-x-0 top-0 h-[2.5px] ${theme.bar}`} />
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${theme.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 divide-y divide-zinc-200/70 border-t border-zinc-200/70 dark:divide-white/10 dark:border-white/10">
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      whileHover={{x: 4}}
                      transition={{duration: 0.15}}
                      className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
