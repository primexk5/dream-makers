import { motion } from 'motion/react';
import { CardSurface, Heading, Text } from '../atoms';
import { fadeUp, hoverLift } from '../../animation';

export function EssenceCard({ pillar }) {
  return (
    <CardSurface
      as={motion.div}
      variants={fadeUp}
      whileHover={hoverLift}
      variant={pillar.variant}
      padding="p-6 sm:p-7"
      className="flex flex-col gap-3 min-h-[190px] soft-shadow"
    >
      <Heading as="h3" size="h3">
        {pillar.title}
      </Heading>
      <Text variant="lead" className="text-chocolate">
        {pillar.description}
      </Text>
    </CardSurface>
  );
}

