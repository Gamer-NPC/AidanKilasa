import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowDownRight, ArrowUpRight, Shield} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';
import {WarpCommandsCanvas} from './WarpCommandsCanvas';

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:px-8 lg:pt-18 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Cybernetic Scan Field + Warp Commands + Circular Portrait Frame */}
        <motion.div
          initial={{opacity: 0, scale: 0.94, y: 12}}
          animate={{opacity: 1, scale: 1, y: 0}}
          transition={{duration: 0.55, ease: EASE}}
          className="relative flex items-center justify-center py-4 lg:col-span-5"
        >
          {/* Cybernetic Scan Backdrop Field (radially feathered into page canvas) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-28px] flex items-center justify-center [mask-image:radial-gradient(circle_at_center,black_46%,transparent_76%)]"
          >
            {/* Micro tactical grid + horizontal scanline texture */}
            <div className="cyber-scan-grid absolute inset-0 opacity-75 dark:opacity-90" />

            {/* 3D warp-speed Linux commands rushing outward around the portrait */}
            <WarpCommandsCanvas />

            {/* Rotating Cybernetic Radar Sweep */}
            <motion.div
              animate={{rotate: 360}}
              transition={{duration: 7, repeat: Infinity, ease: 'linear'}}
              className="absolute h-[420px] w-[420px] rounded-full bg-[conic-gradient(from_0deg,rgba(239,68,68,0.34)_0deg,rgba(236,72,153,0.18)_24deg,rgba(6,182,212,0.2)_44deg,transparent_85deg,transparent_360deg)] sm:h-[460px] sm:w-[460px]"
            />

            {/* Concentric Vector Scan Rings & Crosshairs */}
            <svg
              viewBox="0 0 200 200"
              className="absolute h-[420px] w-[420px] sm:h-[460px] sm:w-[460px]"
            >
              <line x1="100" y1="4" x2="100" y2="196" stroke="#EF4444" strokeWidth="0.4" strokeOpacity="0.28" strokeDasharray="2 3" />
              <line x1="4" y1="100" x2="196" y2="100" stroke="#06B6D4" strokeWidth="0.4" strokeOpacity="0.28" strokeDasharray="2 3" />
              <circle cx="100" cy="100" r="68" fill="none" stroke="#EF4444" strokeWidth="0.5" strokeOpacity="0.28" />
              <circle cx="100" cy="100" r="82" fill="none" stroke="#06B6D4" strokeWidth="0.6" strokeOpacity="0.32" strokeDasharray="3 5" />
              <circle cx="100" cy="100" r="95" fill="none" stroke="#EC4899" strokeWidth="0.45" strokeOpacity="0.24" strokeDasharray="1 6" />
            </svg>

            {/* Sweeping Horizontal Laser Scan Beam */}
            <motion.div
              animate={{y: [-190, 190, -190]}}
              transition={{duration: 4.8, repeat: Infinity, ease: 'easeInOut'}}
              className="absolute h-[2px] w-[380px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent shadow-[0_0_18px_3px_rgba(34,211,238,0.55)] dark:shadow-[0_0_22px_4px_rgba(239,68,68,0.55)] sm:w-[420px]"
            />
          </div>

          {/* Soft ambient multi-color halo behind portrait */}
          <motion.div
            aria-hidden="true"
            animate={{scale: [1, 1.06, 1], opacity: [0.42, 0.7, 0.42]}}
            transition={{duration: 5.5, repeat: Infinity, ease: 'easeInOut'}}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#EF4444]/40 via-[#EC4899]/30 to-[#06B6D4]/30 blur-3xl sm:h-[360px] sm:w-[360px]"
          />

          {/* Spinning chromatic gradient bezel */}
          <div className="relative z-10 aspect-square w-full max-w-[350px] rounded-full p-[3px] shadow-[0_0_45px_rgba(239,68,68,0.3)]">
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#EF4444,#F59E0B,#06B6D4,#8B5CF6,#EC4899,#EF4444)] opacity-90"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full bg-zinc-100 p-2 dark:bg-[#09090F]">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-zinc-200/80 dark:border-white/15">
                {!imgError ? (
                  <img
                    src={PROFILE.portrait}
                    alt="Portrait of Aidan Kilasa, Cybersecurity Professional"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full origin-[49%_22%] scale-[1.55] object-cover object-center contrast-[1.05]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-900 font-display text-5xl font-extrabold text-[#EF4444]">
                    AK
                  </div>
                )}

                {/* Subtle animated circular reticle arcs in Red Team Crimson */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  initial={{opacity: 0.55, rotate: 0}}
                  animate={{opacity: [0.55, 0.9, 0.55], rotate: 360}}
                  transition={{
                    opacity: {duration: 4, repeat: Infinity, ease: 'easeInOut'},
                    rotate: {duration: 42, repeat: Infinity, ease: 'linear'},
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="48.2"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="0.65"
                    strokeOpacity="0.28"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="48.2"
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="16 59.71"
                    strokeDashoffset="8"
                  />
                </motion.svg>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Staggered Typographic Choreography & Luminous Actions */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
          <div>
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.05, ease: EASE}}
              className="font-mono text-xs font-semibold tracking-wide bg-gradient-to-r from-[#DC2626] via-[#EC4899] to-[#D97706] bg-clip-text text-transparent dark:from-[#F87171] dark:via-[#F472B6] dark:to-[#FBBF24]"
            >
              Red Team Operations · Penetration Testing · Threat Hunting
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.12, ease: EASE}}
              className="mt-3 font-display text-[clamp(2.85rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-tight bg-gradient-to-r from-zinc-950 via-[#DC2626] to-[#7C3AED] bg-clip-text text-transparent text-balance dark:from-white dark:via-[#FF6B6B] dark:to-[#FBBF24] drop-shadow-[0_0_28px_rgba(239,68,68,0.18)]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.18, ease: EASE}}
              className="mt-4 font-display text-lg font-bold leading-snug text-zinc-800 dark:text-zinc-100 sm:text-xl"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.24, ease: EASE}}
              className="mt-3 max-w-[54ch] text-base leading-[1.65] text-zinc-600 dark:text-zinc-300"
            >
              {PROFILE.tagline}
            </motion.p>
          </div>

          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.3, ease: EASE}}
            className="mt-8 flex flex-wrap items-center gap-3.5 pt-2"
          >
            <motion.a
              href="#certifications"
              whileHover={{y: -2, scale: 1.01}}
              whileTap={{scale: 0.98}}
              transition={{duration: 0.15}}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#EA580C] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_0_26px_rgba(239,68,68,0.42)] transition-all duration-200 hover:shadow-[0_0_38px_rgba(239,68,68,0.68)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>View Certifications</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              href="#resume"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              transition={{duration: 0.15}}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white/90 px-5 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#06B6D4] hover:text-[#0891B2] hover:shadow-[0_0_22px_rgba(6,182,212,0.22)] dark:border-zinc-700/90 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE] dark:hover:shadow-[0_0_24px_rgba(34,211,238,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
            >
              <span>Resume &amp; Experience</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
