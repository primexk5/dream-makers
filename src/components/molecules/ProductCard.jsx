import { useState } from 'react';
import { motion } from 'motion/react';
import { FiMaximize2 } from 'react-icons/fi';
import { buildWhatsAppUrl } from '../../tokens/brand';
import { buildProductOrderMessage } from '../../utils/order';
import { getProductImage } from '../../data/images';
import { fadeUp, hoverLift } from '../../animation';
import { ImageLightbox } from './ImageLightbox';

function getCtaLabel(item) {
  if (item.ctaLabel) return item.ctaLabel;
  const cat = String(item.category || '').toLowerCase();
  if (cat === 'training') return 'Enroll Now';
  if (cat === 'events') return 'Book Event';
  return 'Order Now';
}

export function ProductCard({ item, onOrderClick }) {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const imageSrc = getProductImage(item);
  const ctaLabel = getCtaLabel(item);
  const isTraining = String(item.category || '').toLowerCase() === 'training';
  const whatsappHref = buildWhatsAppUrl(
    buildProductOrderMessage({
      ...item,
      category: isTraining ? 'Culinary Training' : item.category,
    })
  );

  const buttonClasses = item.featured
    ? 'bg-chocolate text-white hover:bg-tangerine'
    : 'bg-white text-chocolate border border-chocolate/15 hover:bg-cream';

  return (
    <motion.article
      variants={fadeUp}
      whileHover={hoverLift}
      className="group flex flex-col items-center text-center gap-4"
    >
      {/* Clean soft cream card */}
      <div className="w-full bg-[#F7F5F3] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[300px] border border-chocolate/5">
        {/* Top-right price pill */}
        <div className="flex justify-end">
          <span className="inline-flex items-center rounded-full border border-chocolate/10 bg-white/95 px-3 py-1 font-sans font-bold text-xs sm:text-sm text-chocolate shadow-2xs">
            {item.price || item.serves}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center py-1">
          <button
            type="button"
            onClick={() => setIsImageOpen(true)}
            aria-label={`View full image of ${item.name}`}
            className="group/img relative block w-full cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangerine"
          >
            <img
              src={imageSrc}
              alt={item.name}
              loading="lazy"
              style={{
                objectPosition:
                  item.imagePosition === 'top'
                    ? 'center top'
                    : item.imagePosition || 'center',
              }}
              className="h-44 sm:h-48 w-full rounded-xl object-cover transition-[filter] duration-150 group-hover/img:brightness-95"
            />
            <span className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-chocolate/75 text-white opacity-80 shadow-sm transition-opacity duration-150 group-hover/img:opacity-100 sm:opacity-0">
              <FiMaximize2 className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Centered action pill button inside bottom of card */}
        <div className="px-2">
          {onOrderClick ? (
            <motion.button
              type="button"
              onClick={() => onOrderClick(item)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`w-full py-2.5 px-5 rounded-xl font-sans font-bold text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer ${buttonClasses}`}
            >
              {ctaLabel}
            </motion.button>
          ) : (
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`block w-full py-2.5 px-5 rounded-xl font-sans font-bold text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 ${buttonClasses}`}
            >
              {ctaLabel}
            </motion.a>
          )}
        </div>
      </div>

      {/* Centered Title & 1-line Subtitle below the card */}
      <div className="flex flex-col items-center gap-1 px-2">
        <h3 className="font-sans font-bold text-base text-chocolate tracking-tight">
          {item.name}
        </h3>
        <p className="font-sans font-semibold text-xs text-chocolate/70 max-w-[280px] leading-relaxed">
          {item.description}
        </p>
      </div>

      <ImageLightbox
        imageSrc={imageSrc}
        title={item.name}
        subtitle={item.price || item.serves}
        isOpen={isImageOpen}
        onClose={() => setIsImageOpen(false)}
      />
    </motion.article>
  );
}
