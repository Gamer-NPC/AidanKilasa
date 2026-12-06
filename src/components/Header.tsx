import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Resume', href: '#resume'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Blog', href: '#blog'},
];

export function Header({theme, onToggleTheme, onOpenInquiry}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/45 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_-1px_0_rgba(255,255,255,0.45),0_8px_30px_rgba(15,23,42,0.06)] dark:border-white/15 dark:bg-zinc-950/40 dark:shadow-[inset_0_-1px_0_rgba(255,255,255,0.08),0_12px_36px_rgba(0,0,0,0.4)]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 lg:px-8">
        {/* Zone 1: Chromatic gradient wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 bg-gradient-to-r from-[#DC2626] via-[#EC4899] to-[#F59E0B] bg-clip-text text-transparent dark:from-[#FF6B6B] dark:via-[#F472B6] dark:to-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Single-line navigation links with glowing gradient underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-950 dark:hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#EF4444] after:via-[#EC4899] after:to-[#F59E0B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + glowing primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/60 bg-white/55 text-zinc-700 backdrop-blur-md transition-all duration-150 hover:border-[#F59E0B] hover:text-[#D97706] hover:shadow-[0_0_18px_rgba(245,158,11,0.28)] dark:border-white/15 dark:bg-white/5 dark:text-amber-300 dark:hover:border-amber-400/70 dark:hover:shadow-[0_0_18px_rgba(251,191,36,0.25)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#EA580C] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(239,68,68,0.38)] transition-all duration-200 hover:shadow-[0_0_28px_rgba(239,68,68,0.62)] hover:brightness-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/60 bg-white/55 text-zinc-900 backdrop-blur-md md:hidden dark:border-white/15 dark:bg-white/5 dark:text-zinc-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile glass navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/50 bg-white/75 px-6 py-4 backdrop-blur-2xl backdrop-saturate-150 md:hidden dark:border-white/10 dark:bg-zinc-950/75">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-zinc-900 hover:text-[#DC2626] dark:text-zinc-100 dark:hover:text-[#F87171]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#EA580C] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(239,68,68,0.38)]"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
