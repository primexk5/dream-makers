import { motion } from 'motion/react';
import { Heading, Sticker, Text } from '../atoms';
import { EASE, viewportOnce } from '../../animation';

export function SectionHeader({
  eyebrow,
  title,
  sticker,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: EASE }}
      className={`flex flex-col gap-2.5 ${
        isCentered ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      {eyebrow && <Text variant="eyebrow">{eyebrow}</Text>}

      <div
        className={`flex flex-wrap items-center gap-3 sm:gap-4 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <Heading as="h2" size="h1">
          {title}
        </Heading>
        {sticker && (
          <Sticker
            label={sticker.label}
            color={sticker.color}
            rotate={sticker.rotate || '-rotate-6'}
            className="text-[9px] sm:text-[10px]"
          />
        )}
      </div>

      {subtitle && (
        <Text variant="lead" className="max-w-2xl text-chocolate/85">
          {subtitle}
        </Text>
      )}
    </motion.div>
  );
}

