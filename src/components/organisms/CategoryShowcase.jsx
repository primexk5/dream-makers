import { FiArrowRight } from 'react-icons/fi';
import { motion } from 'motion/react';
import { CATEGORY_HIGHLIGHTS } from '../../data/catalog';
import { Button, CardSurface, Heading, Text } from '../atoms';
import { CategoryCard, SectionHeader } from '../molecules';
import { CATEGORY_IMAGES } from '../../data/images';
import { stagger, viewportOnce } from '../../animation';

export function CategoryShowcase({ onNavigate, onOpenOrderModal }) {
  return (
    <section className="w-full bg-cream/65 py-14 sm:py-20">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
      <SectionHeader
        eyebrow="WHAT WE BAKE & COOK"
        title="MADE FOR YOUR TABLE"
        sticker={{ label: 'FRESH', color: 'tangerine', rotate: 'rotate-6' }}
        subtitle="Celebrate people, not just products. Pick a category to explore our favourites and order straight on WhatsApp."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
      >
        {CATEGORY_HIGHLIGHTS.map((cat) => (
          <CategoryCard key={cat.id} category={cat} onSelect={onNavigate} />
        ))}
      </motion.div>

      {/* Events Spotlight Strip */}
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
          <div className="md:col-span-4 overflow-hidden rounded-2xl border border-chocolate/10 h-48">
            <img
              src={CATEGORY_IMAGES.events}
              alt="DreammakersVilla event catering spread"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="md:col-span-8 flex flex-col items-start gap-3">
            <Text variant="eyebrow">EVENTS &amp; CELEBRATIONS</Text>
            <Heading as="h3" size="h2">
              PLANNING A WEDDING, BIRTHDAY OR OFFICE FEAST?
            </Heading>
            <Text variant="body">
              From showstopping tiered cakes to full small-chops platters and party jollof trays, we host every detail with warmth and generous portions.
            </Text>
            <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() =>
                  onOpenOrderModal({
                    name: 'Event Catering & Custom Cake',
                    category: 'events',
                  })
                }
              >
                BOOK YOUR EVENT
              </Button>
              <Button variant="ghost" className="w-full sm:w-auto" onClick={() => onNavigate('events')}>
                EXPLORE EVENTS
                <FiArrowRight className="w-4 h-4 stroke-[3]" />
              </Button>
            </div>
          </div>
        </div>
      </CardSurface>
      </div>
    </section>
  );
}

