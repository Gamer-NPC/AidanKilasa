import {motion} from 'motion/react';
import {ArrowUpRight, BookOpen, Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

interface BlogAndContactProps {
  onOpenInquiry: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function BlogAndContact({onOpenInquiry}: BlogAndContactProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      {/* Blog Section */}
      <section
        id="blog"
        className="border-t border-zinc-200/80 py-14 lg:py-20 dark:border-white/10"
      >
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE}}
          className="flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-semibold text-[#DB2777] tabular-nums dark:text-[#F472B6]">
              06 · Blog
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
              Blog
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.5, ease: EASE}}
          className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-8 backdrop-blur-md shadow-[0_0_36px_rgba(219,39,119,0.1)] dark:border-white/10 dark:bg-zinc-900/75"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#DB2777] via-[#EC4899] to-[#F59E0B]" />

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100 text-[#DB2777] dark:border-white/10 dark:bg-white/5 dark:text-[#F472B6]">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  Coming Soon
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Articles, write-ups, and research notes will be published here.
                </p>
              </div>
            </div>

            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white/90 px-4 py-2 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-all hover:border-[#DB2777] hover:text-[#DB2777] hover:shadow-[0_0_20px_rgba(219,39,119,0.2)] dark:border-white/15 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:border-[#F472B6] dark:hover:text-[#F472B6]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="grid grid-cols-1 gap-6 border-t border-zinc-200/80 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 dark:border-white/10"
      >
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE}}
          className="lg:col-span-3"
        >
          <p className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums dark:text-[#F87171]">
            07 · Direct Channel
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Contact
          </h2>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.5, ease: EASE}}
          className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-8 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.1)] lg:col-span-9 dark:border-white/10 dark:bg-zinc-900/75"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#EF4444] via-[#EC4899] via-[#8B5CF6] to-[#06B6D4]" />

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Let&rsquo;s collaborate on securing your systems.
              </h3>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Available for red team assessments, penetration testing, threat-hunting workshops, and offensive security roles.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={onOpenInquiry}
              whileHover={{y: -2, scale: 1.01}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#EA580C] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(239,68,68,0.42)] transition-all duration-200 hover:shadow-[0_0_34px_rgba(239,68,68,0.68)] hover:brightness-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
            >
              <span>Send Message</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10">
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-all hover:border-[#0284C7] hover:text-[#0284C7] hover:shadow-[0_0_18px_rgba(56,189,248,0.24)] dark:border-white/10 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </motion.a>

            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-all hover:border-[#8B5CF6] hover:text-[#7C3AED] hover:shadow-[0_0_18px_rgba(139,92,246,0.24)] dark:border-white/10 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send direct email"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-all hover:border-[#F59E0B] hover:text-[#D97706] hover:shadow-[0_0_18px_rgba(245,158,11,0.24)] dark:border-white/10 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:border-[#FBBF24] dark:hover:text-[#FBBF24]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email App</span>
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
