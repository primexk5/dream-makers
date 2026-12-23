import { FiAward, FiHeart, FiStar } from 'react-icons/fi';
import { motion } from 'motion/react';
import { Heading, Text } from '../atoms';
import { SectionHeader } from '../molecules';
import { OWNER_STORY_IMAGES } from '../../data/images';
import { EASE, fadeUp, hoverLift, stagger, viewportOnce } from '../../animation';

const STORY_IMAGES = [
  {
    src: OWNER_STORY_IMAGES.owner,
    alt: 'Dreammakers Villa owner in the studio',
    kicker: 'The owner',
    title: 'Hands-on from first sketch to final setup',
  },
  {
    src: OWNER_STORY_IMAGES.certification,
    alt: 'Professional training certification',
    kicker: 'Certification',
    title: 'Trained craft, trusted finishes',
  },
];

const VALUES = [
  { icon: FiAward, label: 'Professional training' },
  { icon: FiHeart, label: 'Personal attention' },
  { icon: FiStar, label: 'Custom finishes' },
];

export function OwnerStorySection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="The hands behind the dream"
          title="Meet the maker"
          sticker={{ label: 'Based in Jos', color: 'sunshine', rotate: 'rotate-6' }}
          subtitle="A small studio with a big love for celebration, built one careful order at a time."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={stagger}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {STORY_IMAGES.map((image) => (
              <motion.figure
                key={image.kicker}
                variants={fadeUp}
                whileHover={hoverLift}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-chocolate/10 bg-cream soft-shadow"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate via-chocolate/75 to-transparent p-2.5 pt-8 sm:p-4 sm:pt-12">
                  <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-sunshine sm:text-[10px]">
                    {image.kicker}
                  </span>
                  <p className="mt-0.5 line-clamp-2 font-display text-[11px] uppercase leading-tight text-white sm:mt-1 sm:text-sm">
                    {image.title}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-chocolate/10 bg-cream p-6 soft-shadow sm:p-8"
          >
            <div>
              <Text variant="eyebrow">Owner&apos;s bio</Text>
              <Heading as="h3" size="h3" uppercase={false} className="mt-3">
                Rooted in Jos, made for every celebration.
              </Heading>
              <Text variant="body" className="mt-4">
                Dreammakers Villa grew from a love for beautiful celebrations into a full-service cake,
                confectionery and event studio in Jos. Every design is handled with personal care, from
                the first flavour idea to the final table setting.
              </Text>
              <Text variant="body" className="mt-3">
                Professional training, practical experience and a close eye for detail shape the work,
                so each order feels thoughtful, personal and unmistakably ours.
              </Text>
            </div>

            <div className="mt-7 grid gap-2 sm:grid-cols-3">
              {VALUES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-chocolate/10 bg-white px-3 py-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-tangerine" />
                  <span className="font-sans text-xs font-bold text-chocolate">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
