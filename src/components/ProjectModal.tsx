import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ExternalLink, X} from 'lucide-react';
import {SECURITY_PROJECTS, type SecurityProject} from '../data/portfolioData';
import {AuthMatrixDiagram} from './SecurityDiagramVisual';

interface ProjectModalProps {
  project: SecurityProject | null;
  onClose: () => void;
  onSelectProject: (project: SecurityProject) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectModal({project, onClose, onSelectProject}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const currentIndex = SECURITY_PROJECTS.findIndex((item) => item.id === project.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectProject(SECURITY_PROJECTS[(currentIndex + 1) % SECURITY_PROJECTS.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectProject(
          SECURITY_PROJECTS[
            (currentIndex - 1 + SECURITY_PROJECTS.length) % SECURITY_PROJECTS.length
          ],
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = SECURITY_PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject =
    SECURITY_PROJECTS[(currentIndex - 1 + SECURITY_PROJECTS.length) % SECURITY_PROJECTS.length];
  const nextProject = SECURITY_PROJECTS[(currentIndex + 1) % SECURITY_PROJECTS.length];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.2}}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{opacity: 0, scale: 0.96, y: 14}}
        animate={{opacity: 1, scale: 1, y: 0}}
        exit={{opacity: 0, scale: 0.96, y: 10}}
        transition={{duration: 0.25, ease: EASE}}
        className="relative flex max-h-[92vh] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums text-[#DC2626] dark:text-[#F87171]">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              aria-label={`Previous project: ${prevProject.title}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              aria-label={`Next project: ${nextProject.title}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 lg:p-10">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-zinc-200 bg-[#09090B] dark:border-zinc-800">
            {project.isDiagram ? (
              <AuthMatrixDiagram expanded />
            ) : project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-8 text-zinc-100">
                <p className="font-display text-xl font-bold">{project.title}</p>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance lg:text-3xl dark:text-zinc-50"
              >
                {project.title}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.summary}
              </p>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626]"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 border-b border-zinc-200 py-6 sm:grid-cols-3 dark:border-zinc-800">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-bold text-zinc-950 tabular-nums dark:text-zinc-50">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  01. Problem Scope
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {project.problem}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  02. Engineering Approach
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {project.approach}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  03. Measured Outcome
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  Technical Specifications
                </h3>
                <dl className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
                  {project.specs.map((spec) => (
                    <div key={spec.key} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-xs text-zinc-500 dark:text-zinc-400">{spec.key}</dt>
                      <dd className="text-right font-mono text-xs font-medium text-zinc-900 tabular-nums dark:text-zinc-200">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
