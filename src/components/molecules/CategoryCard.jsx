import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'motion/react';
import { Button, CardSurface, Heading, Sticker, Text } from '../atoms';
import { CATEGORY_IMAGES } from '../../data/images';
import { fadeUp, hoverLift } from '../../animation';

export function CategoryCard({ category, onSelect }) {
  return (
    <CardSurface
      as={motion.article}
      variants={fadeUp}
      whileHover={hoverLift}
      variant={category.variant}
      className="group flex flex-col justify-between gap-5 soft-shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <Heading as="h3" size="h3">
          {category.title}
        </Heading>
        {category.sticker && (
          <Sticker
            label={category.sticker.label}
            color={category.sticker.color}
            rotate={category.sticker.rotate}
          />
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-chocolate/10 h-44">
        <img
          src={CATEGORY_IMAGES[category.id]}
          alt={category.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-4">
        <Text variant="body" className="text-chocolate">
          {category.description}
        </Text>
        <div>
          <Button variant="ghost" onClick={() => onSelect(category.id)} className="px-0">
            SEE THE MENU
            <FiArrowRight className="w-4 h-4 stroke-[3]" />
          </Button>
        </div>
      </div>
    </CardSurface>
  );
}

