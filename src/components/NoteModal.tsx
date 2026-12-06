import {useEffect} from 'react';
import {motion} from 'motion/react';
import {X} from 'lucide-react';
import type {SecurityBlogPost} from '../data/portfolioData';

interface NoteModalProps {
  post: SecurityBlogPost | null;
  onClose: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function NoteModal({post, onClose}: NoteModalProps) {
  useEffect(() => {
    if (!post) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.2}}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <motion.article
        initial={{opacity: 0, scale: 0.96, y: 14}}
        animate={{opacity: 1, scale: 1, y: 0}}
        exit={{opacity: 0, scale: 0.96, y: 10}}
        transition={{duration: 0.25, ease: EASE}}
        className="relative flex max-h-[88vh] w-full max-w-[720px] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="text-[#DC2626] dark:text-[#F87171]">{post.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DC2626] text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-8 lg:px-10 lg:py-10">
          <h2
            id="blog-modal-title"
            className="font-display text-2xl font-bold leading-tight tracking-tight text-zinc-950 text-balance lg:text-3xl dark:text-zinc-50"
          >
            {post.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-5 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            {post.body.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[65ch] text-base leading-[1.75] text-zinc-800 dark:text-zinc-200"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
