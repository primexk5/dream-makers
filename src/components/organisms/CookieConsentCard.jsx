import { useState } from 'react';
import { FiCheck, FiShield, FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from '../../animation';

const STORAGE_KEY = 'dreammakers.cookie-consent.v1';

export function CookieConsentCard({ isOpen = false, onClose }) {
  const [hasChoice, setHasChoice] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return true;
    }
  });
  const [detailsOpen, setDetailsOpen] = useState(false);
  const visible = !hasChoice || isOpen;

  const saveChoice = (value) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      setHasChoice(true);
    }
    setHasChoice(true);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE }}
          role="region"
          aria-label="Privacy and cookies"
          className="fixed bottom-20 left-4 right-4 z-40 w-auto rounded-2xl border border-chocolate/25 bg-white p-5 shadow-2xl sm:bottom-5 sm:left-5 sm:right-auto sm:w-[400px]"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sunshine/30 text-chocolate">
              <FiShield className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-sans font-bold text-xs uppercase tracking-wider text-tangerine">
                Privacy &amp; Cookies
              </p>
              <h2 className="font-display text-lg leading-tight text-chocolate">
                Your choice stays on this device
              </h2>
            </div>
            {hasChoice && isOpen && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cookie settings"
                className="rounded-full p-1 text-chocolate/60 hover:bg-cream hover:text-chocolate cursor-pointer"
              >
                <FiX className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="mt-3 font-sans text-sm font-semibold leading-relaxed text-chocolate">
            Essential storage remembers this choice. Optional storage is used only if you accept.
          </p>

          <AnimatePresence initial={false}>
            {detailsOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid gap-2 rounded-xl bg-cream p-3 font-sans text-xs font-semibold leading-relaxed text-chocolate">
                  <p><strong className="text-chocolate">Essential:</strong> remembers your cookie choice.</p>
                  <p><strong className="text-chocolate">Optional:</strong> helps us improve the site.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => saveChoice('essential')}
              className="min-h-10 flex-1 rounded-xl border border-chocolate/25 bg-white px-4 py-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate hover:bg-cream cursor-pointer"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => saveChoice('all')}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-chocolate px-4 py-2 font-sans font-bold text-xs uppercase tracking-wider text-white hover:bg-tangerine cursor-pointer"
            >
              <FiCheck className="h-3.5 w-3.5" />
              Accept all
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDetailsOpen((prev) => !prev)}
            className="mt-3 font-sans font-bold text-xs uppercase tracking-wider text-chocolate/80 hover:text-tangerine cursor-pointer"
          >
            {detailsOpen ? 'Hide details' : 'Details'}
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
