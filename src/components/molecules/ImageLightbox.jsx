import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FiX } from 'react-icons/fi';
import { EASE } from '../../animation';

export function ImageLightbox({ imageSrc, title, subtitle, isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="image-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full view`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-chocolate/85 p-4 backdrop-blur-sm sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close full image view"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-chocolate shadow-lg transition-colors duration-150 hover:bg-sunshine cursor-pointer sm:right-6 sm:top-6"
          >
            <FiX className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="flex max-h-full w-full max-w-4xl flex-col items-center"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <img
              src={imageSrc}
              alt={title}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl bg-cream object-contain shadow-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
              <p className="font-sans font-bold text-sm text-white sm:text-base">{title}</p>
              {subtitle && (
                <span className="font-sans font-bold text-sm text-sunshine sm:text-base">
                  {subtitle}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
