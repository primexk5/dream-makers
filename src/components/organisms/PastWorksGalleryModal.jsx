import { useEffect, useRef } from 'react';
import { FiImage, FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'motion/react';
import { CardSurface, Heading, Text } from '../atoms';
import { PAST_WORKS_IMAGES } from '../../data/images';
import { EASE, fadeUp, stagger } from '../../animation';

export function PastWorksGalleryModal({ isOpen, onClose }) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="past-works-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-chocolate/65 backdrop-blur-[2px] flex items-end justify-center p-3 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="past-works-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <CardSurface
            as={motion.div}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE }}
            variant="surface"
            rounded="rounded-t-3xl sm:rounded-3xl"
            padding="p-5 sm:p-8"
            className="relative w-full max-w-5xl shadow-2xl max-h-[92vh] overflow-y-auto border border-chocolate/15"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close past works gallery"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream flex items-center justify-center text-chocolate hover:bg-sunshine cursor-pointer"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="flex flex-col gap-1.5 pr-12">
              <p className="inline-flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-widest text-tangerine">
                <FiImage className="w-3.5 h-3.5" />
                DreammakersVilla Portfolio
              </p>
              <Heading as="h2" size="h3">
                PAST WORKS GALLERY
              </Heading>
              <Text variant="body">
                A peek at cakes, pastries, catering and event pieces made with care in Jos.
              </Text>
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-6"
            >
              {PAST_WORKS_IMAGES.map((work) => (
                <motion.figure
                  key={work.title}
                  variants={fadeUp}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative aspect-square overflow-hidden rounded-2xl border border-chocolate/10 bg-cream"
                >
                  <img
                    src={work.src}
                    alt={work.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/90 to-transparent px-3 pb-3 pt-8">
                    <span className="block font-sans font-bold text-[9px] uppercase tracking-wider text-sunshine">
                      {work.tag}
                    </span>
                    <span className="block font-sans font-bold text-[11px] leading-tight text-white">
                      {work.title}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </CardSurface>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
