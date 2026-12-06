import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ExternalLink, X} from 'lucide-react';
import {CERTIFICATIONS, PROFILE, type CertificationItem} from '../data/portfolioData';
import {C3saCredentialArtwork} from './SecurityDiagramVisual';

interface CertificationModalProps {
  cert: CertificationItem | null;
  onClose: () => void;
  onSelectCert: (cert: CertificationItem) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function CertificationModal({cert, onClose, onSelectCert}: CertificationModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [cert?.id]);

  useEffect(() => {
    if (!cert) return;
    const currentIndex = CERTIFICATIONS.findIndex((item) => item.id === cert.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectCert(CERTIFICATIONS[(currentIndex + 1) % CERTIFICATIONS.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectCert(
          CERTIFICATIONS[(currentIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length],
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose, onSelectCert]);

  if (!cert) return null;

  const currentIndex = CERTIFICATIONS.findIndex((item) => item.id === cert.id);
  const prevCert =
    CERTIFICATIONS[(currentIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length];
  const nextCert = CERTIFICATIONS[(currentIndex + 1) % CERTIFICATIONS.length];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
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
            <span className="text-[#DC2626] dark:text-[#F87171]">{cert.code}</span>
            <span aria-hidden="true">·</span>
            <span>{cert.issuer}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{cert.year}</span>
          </div>

          <div className="flex items-center gap-2">
            {CERTIFICATIONS.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectCert(prevCert)}
                  aria-label={`Previous certification: ${prevCert.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCert(nextCert)}
                  aria-label={`Next certification: ${nextCert.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certification details"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 lg:p-10">
          <div className="mx-auto max-w-[780px] overflow-hidden rounded-xl border border-zinc-200 bg-[#09090B] dark:border-zinc-800">
            <div className="aspect-[1.414/1] w-full">
              {cert.image && !imgError ? (
                <img
                  src={cert.image}
                  alt={cert.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <C3saCredentialArtwork />
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
            <div>
              <h2
                id="cert-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance lg:text-3xl dark:text-zinc-50"
              >
                {cert.name}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {cert.summary}
              </p>
            </div>

            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626]"
            >
              <span>Verify Credential</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                Credential Record
              </h3>
              <dl className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Recipient</dt>
                  <dd className="text-right font-mono text-xs font-medium text-zinc-900 dark:text-zinc-200">
                    {PROFILE.name}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Issuer</dt>
                  <dd className="text-right font-mono text-xs font-medium text-zinc-900 dark:text-zinc-200">
                    {cert.issuer}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Issued Date</dt>
                  <dd className="text-right font-mono text-xs font-medium text-zinc-900 tabular-nums dark:text-zinc-200">
                    {cert.year}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">Credential ID</dt>
                  <dd className="text-right font-mono text-xs font-medium text-zinc-900 tabular-nums break-all dark:text-zinc-200">
                    {cert.credentialId}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
