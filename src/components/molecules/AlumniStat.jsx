import { motion } from 'motion/react';
import { CardSurface } from '../atoms';
import { fadeUp, hoverLift } from '../../animation';

export function AlumniStat({ stat }) {
  return (
    <CardSurface
      as={motion.div}
      variants={fadeUp}
      whileHover={hoverLift}
      variant={stat.color}
      padding="p-5"
      rounded="rounded-2xl"
      className="text-center soft-shadow"
    >
      <p className="font-display text-3xl sm:text-4xl text-chocolate leading-none">
        {stat.value}
      </p>
      <p className="font-sans font-bold text-[11px] uppercase tracking-wider text-chocolate/75 mt-2">
        {stat.label}
      </p>
    </CardSurface>
  );
}
