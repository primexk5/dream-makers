import { motion } from 'motion/react';
import { ESSENCE_PILLARS } from '../../data/catalog';
import { CardSurface, Heading, Logo, Text } from '../atoms';
import { EssenceCard, SectionHeader } from '../molecules';
import { stagger, viewportOnce } from '../../animation';

export function BrandEssenceSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
      <SectionHeader
        eyebrow="WHO WE ARE"
        title="BRAND ESSENCE"
        sticker={{ label: 'WARM HOST', color: 'grape', rotate: '-rotate-3' }}
        subtitle="Who DreammakersVilla is and how we welcome every celebration in Jos."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
      >
        {ESSENCE_PILLARS.map((pillar) => (
          <EssenceCard key={pillar.title} pillar={pillar} />
        ))}
      </motion.div>

      {/* Signature Crest & Promise Banner */}
      <CardSurface
        as={motion.div}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        variant="surface"
        padding="p-6 sm:p-8"
        className="mt-8 soft-shadow"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex items-center justify-center bg-cream border border-chocolate/10 rounded-2xl">
            <Logo variant="full" />
          </div>
          <div className="md:col-span-7 flex flex-col gap-3">
            <Heading as="h3" size="h3" color="tangerine">
              MADE WITH LOVE, BAKED WITH PERFECTION.
            </Heading>
            <Text variant="lead">
              Celebrate life&apos;s sweet moments with cakes that leave lasting memories.
            </Text>
            <Text variant="body">
              Every sponge is baked from scratch, every meat pie leaves the oven golden, and every pot of soup is simmered with care right here at Kalwa Shopping Mall, Jos.
            </Text>
          </div>
        </div>
      </CardSurface>
    </section>
  );
}

