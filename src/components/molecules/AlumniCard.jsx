import { FiMapPin } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa6';
import { motion } from 'motion/react';
import { CardSurface, Sticker, Text } from '../atoms';
import { fadeUp, hoverLift } from '../../animation';

export function AlumniCard({ story }) {
  return (
    <CardSurface
      as={motion.article}
      variants={fadeUp}
      whileHover={hoverLift}
      variant={story.variant}
      padding="p-6 sm:p-7"
      className="h-full flex flex-col gap-5 soft-shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-chocolate text-sunshine border border-chocolate/20 flex items-center justify-center font-display text-sm shrink-0">
            {story.initials}
          </div>
          <div>
            <h3 className="font-sans font-bold text-base text-chocolate leading-tight">
              {story.name}
            </h3>
            <p className="font-sans font-bold text-[11px] uppercase tracking-wide text-chocolate/70">
              {story.track}
            </p>
          </div>
        </div>
        <Sticker label={story.cohort} color="grape" rotate="rotate-3" className="shrink-0" />
      </div>

      <FaQuoteLeft className="w-5 h-5 text-tangerine stroke-[2.5]" />
      <Text variant="lead" className="text-chocolate leading-relaxed">
        {story.quote}
      </Text>

      <div className="mt-auto pt-4 border-t border-chocolate/15 flex flex-col gap-1.5">
        <p className="font-sans font-bold text-xs text-chocolate">{story.highlight}</p>
        <p className="inline-flex items-center gap-1 font-sans font-semibold text-[11px] text-chocolate/65">
          <FiMapPin className="w-3 h-3" />
          {story.location}
        </p>
      </div>
    </CardSurface>
  );
}
