import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Award, FolderGit2, Github} from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE,
  type CertificationItem,
} from '../data/portfolioData';
import {C3saCredentialArtwork} from './SecurityDiagramVisual';

interface ProjectsAndCertsProps {
  onSelectCert: (cert: CertificationItem) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const CERT_ACCENTS: Record<
  string,
  {
    text: string;
    bar: string;
    hover: string;
  }
> = {
  'cwl-csf': {
    text: 'text-[#059669] dark:text-[#34D399]',
    bar: 'bg-gradient-to-r from-[#10B981] via-[#FBBF24] to-[#22C55E]',
    hover: 'hover:border-[#10B981]/70 hover:shadow-[0_0_34px_rgba(16,185,129,0.24)]',
  },
  'cwl-c3sa': {
    text: 'text-[#16A34A] dark:text-[#4ADE80]',
    bar: 'bg-gradient-to-r from-[#22C55E] via-[#8B5CF6] to-[#10B981]',
    hover: 'hover:border-[#22C55E]/70 hover:shadow-[0_0_34px_rgba(34,197,94,0.24)]',
  },
};

export function ProjectsAndCerts({onSelectCert}: ProjectsAndCertsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      {/* Projects Section */}
      <section
        id="projects"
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
            <p className="font-mono text-xs font-semibold text-[#7C3AED] tabular-nums dark:text-[#A78BFA]">
              04 · Projects
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
              Projects
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.5, ease: EASE}}
          className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-8 backdrop-blur-md shadow-[0_0_36px_rgba(139,92,246,0.1)] dark:border-white/10 dark:bg-zinc-900/75"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#EF4444] via-[#8B5CF6] to-[#06B6D4]" />

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100 text-[#7C3AED] dark:border-white/10 dark:bg-white/5 dark:text-[#A78BFA]">
                <FolderGit2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  Coming Soon
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Projects and repositories will be listed here.
                </p>
              </div>
            </div>

            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{y: -2}}
              whileTap={{scale: 0.98}}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white/90 px-4 py-2 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-all hover:border-[#8B5CF6] hover:text-[#7C3AED] hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] dark:border-white/15 dark:bg-zinc-950/90 dark:text-zinc-100 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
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
            <p className="font-mono text-xs font-semibold text-[#059669] tabular-nums dark:text-[#34D399]">
              05 · Credentials
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
              Certifications
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Verified practical exploitation, multi-cloud security, and security operations credentials.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const imgFailed = failedImages[cert.id];
            const accent = CERT_ACCENTS[cert.id] ?? {
              text: 'text-[#DC2626] dark:text-[#F87171]',
              bar: 'bg-gradient-to-r from-[#EF4444] to-[#FBBF24]',
              hover: 'hover:border-[#EF4444]/70 hover:shadow-[0_0_32px_rgba(239,68,68,0.22)]',
            };
            return (
              <motion.button
                key={cert.id}
                type="button"
                initial={{opacity: 0, y: 20, scale: 0.98}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.4, delay: idx * 0.06, ease: EASE}}
                whileHover={{y: -6}}
                whileTap={{scale: 0.99}}
                onClick={() => onSelectCert(cert)}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 text-left backdrop-blur-md transition-all duration-200 dark:border-white/10 dark:bg-zinc-900/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444] ${accent.hover}`}
              >
                <div className={`absolute inset-x-0 top-0 z-10 h-[2.5px] ${accent.bar}`} />

                <div className="relative aspect-[1.414/1] w-full overflow-hidden bg-[#09090B]">
                  {cert.image && !imgFailed ? (
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(cert.id)}
                      className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <C3saCredentialArtwork />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <div className="flex items-center gap-2 font-mono font-semibold">
                        <span className={accent.text}>{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-zinc-500 dark:text-zinc-400">
                          {cert.year}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${accent.text}`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2.5 flex items-start gap-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      <Award className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`} aria-hidden="true" />
                      <span>{cert.name}</span>
                    </h3>
                  </div>

                  <p className="border-t border-zinc-200/80 pt-3 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                    {cert.skills.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
