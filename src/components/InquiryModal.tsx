import {useEffect, useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {Check, X} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ENGAGEMENT_TYPES = [
  'Red Team Assessment',
  'Penetration Test',
  'Threat Hunting',
  'Full-Time / Role',
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function InquiryModal({isOpen, onClose}: InquiryModalProps) {
  const [selectedType, setSelectedType] = useState('Red Team Assessment');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Please enter your name, a valid email address, and a brief overview.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.2}}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{opacity: 0, scale: 0.96, y: 14}}
        animate={{opacity: 1, scale: 1, y: 0}}
        exit={{opacity: 0, scale: 0.96, y: 10}}
        transition={{duration: 0.25, ease: EASE}}
        className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl lg:p-8 dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
          <div>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Direct Inquiry · {PROFILE.email}
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Contact Aidan Kilasa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <motion.div
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            className="py-8"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#10B981]/15 text-[#10B981]">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Ready to send to {PROFILE.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Thanks, {name}. Your {selectedType.toLowerCase()} note is ready to open in your email client for{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium text-[#DC2626] underline dark:text-[#F87171]"
              >
                {PROFILE.email}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `[${selectedType}] Inquiry from ${name}`,
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nReply Email: ${email}\nFocus: ${selectedType}\n\n${message}`,
                )}`}
                className="inline-flex min-h-[40px] items-center rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-medium text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626]"
              >
                Open in Email App
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] rounded-lg border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Edit Message
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                Engagement Focus
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {ENGAGEMENT_TYPES.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'border-[#DC2626] bg-[#DC2626]/10 text-[#DC2626] dark:border-[#EF4444] dark:bg-[#EF4444]/15 dark:text-[#F87171]'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-[#EF4444]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-[#EF4444]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-900 dark:text-zinc-100">
                Scope or Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share scope, target environment, or role details."
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#DC2626] focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-[#EF4444]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-lg bg-[#DC2626] px-5 py-2 text-sm font-medium text-white hover:bg-[#B91C1C] dark:bg-[#EF4444] dark:hover:bg-[#DC2626] cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
