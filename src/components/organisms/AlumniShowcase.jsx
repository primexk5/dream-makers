import { FiArrowRight } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa6';
import { motion } from 'motion/react';
import { Button, CardSurface, Heading, Text } from '../atoms';
import { AlumniCard, AlumniStat, SectionHeader } from '../molecules';
import { ALUMNI_JOURNEY, ALUMNI_STATS, ALUMNI_STORIES } from '../../data/alumni';
import { stagger, viewportOnce } from '../../animation';

export function AlumniShowcase({ onNavigate, onOpenOrderModal }) {
  return (
    <>
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
        <SectionHeader
          eyebrow="OUR GRADUATES"
          title="ALUMNI SPOTLIGHT"
          sticker={{ label: 'PROUD OF YOU', color: 'tangerine', rotate: '-rotate-3' }}
          subtitle="Meet some of the bakers, caterers and creators who turned their DreammakersVilla training into real work."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8"
        >
          {ALUMNI_STATS.map((stat) => (
            <AlumniStat key={stat.label} stat={stat} />
          ))}
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          {ALUMNI_STORIES.map((story) => (
            <AlumniCard key={story.id} story={story} />
          ))}
        </motion.div>
      </section>

      <section className="w-full bg-cream py-14 sm:py-16 mt-14 sm:mt-16">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
          <SectionHeader
            eyebrow="THE PATH"
            title="FROM LEARNER TO MAKER"
            sticker={{ label: 'GROW', color: 'leaf', rotate: 'rotate-3' }}
            subtitle="Every cohort follows the same practical path: build skills, prove them and take them into the world."
            align="center"
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9"
          >
            {ALUMNI_JOURNEY.map((step, index) => (
              <CardSurface
                key={step.title}
                variant="surface"
                padding="p-5"
                rounded="rounded-2xl"
                className="h-full flex flex-col gap-3 soft-shadow"
              >
                <div className="w-9 h-9 rounded-full bg-sunshine/40 border border-chocolate/15 flex items-center justify-center font-display text-sm">
                  {index + 1}
                </div>
                <Heading as="h3" size="h4">
                  {step.title}
                </Heading>
                <Text variant="body" className="text-chocolate/80">
                  {step.description}
                </Text>
              </CardSurface>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <CardSurface
          as={motion.div}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          variant="surface"
          padding="p-7 sm:p-10"
          className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center"
        >
          <div className="md:col-span-4 min-h-48 flex flex-col items-center justify-center gap-3 rounded-2xl border border-chocolate/10 bg-sunshine/15 p-6 text-center">
            <FaGraduationCap className="w-14 h-14 text-tangerine" />
            <p className="font-display text-lg leading-tight text-chocolate uppercase">
              Skills that travel
            </p>
          </div>
          <div className="md:col-span-8 flex flex-col items-start gap-4">
            <p className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-widest text-tangerine">
              <FaGraduationCap className="w-4 h-4" />
              Your turn
            </p>
            <Heading as="h2" size="h2">
              JOIN THE NEXT COHORT
            </Heading>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-chocolate/75 max-w-2xl">
              Learn cake artistry, pastry production, culinary skills, beverages and workplace competencies from a team that trains for the real world.
            </p>
            <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() =>
                  onOpenOrderModal({
                    name: 'Culinary Training Enrollment',
                    category: 'training',
                  })
                }
              >
                ENROLL NOW
              </Button>
              <Button variant="secondary" className="w-full sm:w-auto" onClick={() => onNavigate('training')}>
                VIEW TRAINING TRACKS
                <FiArrowRight className="w-4 h-4 stroke-[3]" />
              </Button>
            </div>
          </div>
        </CardSurface>
      </section>
    </>
  );
}
