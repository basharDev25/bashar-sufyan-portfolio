import { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CINEMATIC_EASE } from '../../lib/motion';

interface ToastNoticeProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastNotice({ message, onDismiss }: ToastNoticeProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 4800);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
          className="fixed right-5 bottom-5 left-5 z-50 mx-auto max-w-md sm:left-auto"
        >
          <div className="flex items-start gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-3.5 text-sm text-[var(--text-primary)] shadow-lg backdrop-blur-md">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <p className="flex-1 leading-relaxed text-[var(--text-secondary)]">{message}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
