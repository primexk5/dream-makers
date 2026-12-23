import { motion } from 'motion/react';
import { HERO_IMAGES } from '../../data/images';

const THUMBNAILS = [
  { key: 'cakes', label: 'Cakes' },
  { key: 'pastries', label: 'Pastries' },
  { key: 'foods', label: 'Foods' },
  { key: 'events', label: 'Events' },
];

export function TreatThumbnailStrip({ activeKey, onSelect }) {
  return (
    <div
      className="grid w-full max-w-sm grid-cols-4 gap-2 sm:inline-grid sm:w-auto sm:gap-2.5 sm:max-w-none"
      role="tablist"
      aria-label="Preview DreammakersVilla menu categories"
    >
      {THUMBNAILS.map((item) => {
        const isActive = activeKey === item.key;
        return (
          <motion.button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={item.label}
            title={item.label}
            onClick={() => onSelect(item.key)}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            className="relative aspect-square w-full max-w-16 justify-self-center rounded-xl bg-[#6F4E3E] p-1 sm:w-16 sm:p-1.5 cursor-pointer"
          >
            {isActive && (
              <motion.span
                layoutId="active-treat-thumbnail"
                className="absolute inset-0 rounded-xl bg-chocolate ring-2 ring-tangerine ring-offset-2 ring-offset-chocolate lg:ring-offset-cream"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              />
            )}
            <img
              src={HERO_IMAGES[item.key]}
              alt={item.label}
              loading="lazy"
              className="relative z-10 h-full w-full rounded-lg object-cover"
            />
          </motion.button>
        );
      })}
    </div>
  );
}
