import {PROFILE} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between lg:px-8 dark:text-zinc-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold bg-gradient-to-r from-[#DC2626] via-[#EC4899] to-[#F59E0B] bg-clip-text text-transparent dark:from-[#F87171] dark:via-[#F472B6] dark:to-[#FBBF24]">
            © 2026 {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>Red Teamer &amp; Cybersecurity Professional</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <a href="#about" className="transition-colors hover:text-[#DC2626] dark:hover:text-[#F87171]">
            About
          </a>
          <a href="#resume" className="transition-colors hover:text-[#D97706] dark:hover:text-[#FBBF24]">
            Resume
          </a>
          <a href="#skills" className="transition-colors hover:text-[#0891B2] dark:hover:text-[#22D3EE]">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Projects
          </a>
          <a href="#certifications" className="transition-colors hover:text-[#059669] dark:hover:text-[#34D399]">
            Certifications
          </a>
          <a href="#blog" className="transition-colors hover:text-[#DB2777] dark:hover:text-[#F472B6]">
            Blog
          </a>
          <a href="#home" className="transition-colors hover:text-[#DC2626] dark:hover:text-[#F87171]">
            Top
          </a>
        </nav>
      </div>
    </footer>
  );
}
