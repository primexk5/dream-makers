import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../../tokens/brand';
import { getProductImage } from '../../data/images';
import { fadeUp, hoverLift } from '../../animation';

function getCtaLabel(item) {
  if (item.ctaLabel) return item.ctaLabel;
  const cat = String(item.category || '').toLowerCase();
  if (cat === 'training') return 'Enroll Now';
  if (cat === 'events') return 'Book Event';
  return 'Order Now';
}

export function ProductCard({ item, onOrderClick }) {
  const ctaLabel = getCtaLabel(item);
  const isTraining = String(item.category || '').toLowerCase() === 'training';
  const whatsappHref = buildWhatsAppUrl(
    isTraining
      ? `Hello Dreammakers Villa! I'd like to enroll in "${item.name}" (${item.serves}).`
      : `Hello Dreammakers Villa! I'd like to order "${item.name}" (${item.serves}).`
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
      {/* Clean soft gray/cream card matching Image 2 */}
      <div className="w-full bg-[#F7F5F3] rounded-2xl p-6 flex flex-col justify-between gap-4 min-h-[290px] transition-transform duration-150 group-hover:-translate-y-1">
        {/* Top-right price only */}
        <div className="flex justify-end">
          <span className="font-sans font-bold text-sm sm:text-base text-chocolate">
            {item.price || item.serves}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center py-1">
          <img
            src={getProductImage(item)}
            alt={item.name}
            loading="lazy"
            className="h-40 w-full rounded-xl object-cover"
          />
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
        <p className="font-sans font-semibold text-xs text-chocolate/60 max-w-[260px] leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
