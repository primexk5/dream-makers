import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Button, Heading, Text } from '../atoms';
import { RatingPill, TreatThumbnailStrip } from '../molecules';
import { HERO_IMAGES } from '../../data/images';
import { EASE, fadeUp, stagger } from '../../animation';

const HERO_SPOTLIGHTS = {
  cakes: {
    page: 'cakes',
    caption: 'Made with love and finest ingredients, our signature cakes turn every milestone into lasting memories.',
  },
  pastries: {
    page: 'pastries',
    caption: 'Baked fresh every morning in Jos — flaky meat pies, glazed doughnuts and golden cinnamon rolls.',
  },
  foods: {
    page: 'foods',
    caption: 'Hearty smoky jollof, homestyle egusi and celebration lunch packs cooked fresh for your table.',
  },
  events: {
    page: 'events',
    caption: 'From bespoke multi-tier wedding cakes to full event platters, crafted warm at Kalwa Shopping Mall.',
  },
};

const HERO_KEYS = Object.keys(HERO_SPOTLIGHTS);

export function HeroSection({ onNavigate, onOpenOrderModal }) {
  const [activeTreat, setActiveTreat] = useState('cakes');
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const spotlight = HERO_SPOTLIGHTS[activeTreat] || HERO_SPOTLIGHTS.cakes;

  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveTreat((current) => {
        const index = HERO_KEYS.indexOf(current);
        return HERO_KEYS[(index + 1) % HERO_KEYS.length];
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section
      ref={heroRef}
      className="relative isolate w-full overflow-hidden bg-chocolate min-h-[calc(100svh-7rem)] lg:min-h-0 lg:bg-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={activeTreat}
          src={HERO_IMAGES[activeTreat]}
          alt={`DreammakersVilla ${activeTreat} made fresh in Jos`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center lg:hidden"
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-chocolate/85 via-chocolate/55 to-chocolate/90 lg:hidden" />

      <div className="relative z-10 mx-auto flex min-h-[inherit] w-full max-w-6xl flex-col px-4 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-12 lg:min-h-0 lg:pb-0 lg:pt-4">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Heading
            as="h1"
            size="hero"
            className="text-center text-[1.9rem] leading-[1.06] text-white drop-shadow-sm sm:text-[3.6rem] sm:leading-[1.02] md:text-[4.5rem] lg:text-[5.25rem] lg:text-chocolate lg:drop-shadow-none"
          >
            CAKE AND PASTRIES
          </Heading>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid flex-1 grid-cols-1 items-end gap-6 pt-8 sm:gap-8 sm:pt-12 lg:grid-cols-12 lg:gap-4 lg:pt-10"
        >
          <motion.div
            variants={fadeUp}
            className="order-2 flex flex-col items-center gap-5 text-center lg:order-1 lg:col-span-4 lg:items-start lg:pb-16 lg:text-left"
          >
            <p className="font-display text-xl leading-[1.2] tracking-tight text-cream sm:text-[2rem] sm:leading-[1.15] lg:text-chocolate">
              Baking Smiles
              <br />
              One Cake
              <br />
              At A Time
            </p>

            <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
              <div className="w-full sm:w-auto lg:hidden">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  onClick={() => onNavigate(spotlight.page)}
                >
                  SEE OUR MENU
                </Button>
              </div>
              <div className="hidden lg:block">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate(spotlight.page)}
                >
                  SEE OUR MENU
                </Button>
              </div>
              {onOpenOrderModal && (
                <>
                  <div className="w-full sm:w-auto lg:hidden">
                    <Button
                      variant="tangerine"
                      size="lg"
                      className="w-full"
                      onClick={() => onOpenOrderModal()}
                    >
                      ORDER NOW
                    </Button>
                  </div>
                  <div className="hidden lg:block">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => onOpenOrderModal()}
                    >
                      ORDER NOW
                    </Button>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="hidden lg:order-2 lg:col-span-4 lg:flex lg:items-end lg:justify-center"
          >
            <motion.div
              whileHover={{ y: -6, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative w-full max-w-[330px] aspect-[4/5] overflow-hidden rounded-[2rem] border border-chocolate/15 soft-shadow sm:max-w-[380px]"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img
                  key={activeTreat}
                  src={HERO_IMAGES[activeTreat]}
                  alt={`DreammakersVilla ${activeTreat} made fresh in Jos`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/85 via-chocolate/35 to-transparent px-5 pb-5 pt-14">
                <p className="font-display text-lg leading-tight text-white uppercase">
                  Made with love,
                  <br />
                  baked with perfection
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="order-1 flex flex-col items-center gap-4 text-center lg:order-3 lg:col-span-4 lg:items-start lg:pb-16 lg:pl-8 lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.45, ease: EASE }}
              className="rounded-full border border-white/25 bg-chocolate/45 px-4 py-2 text-center backdrop-blur-md lg:hidden"
            >
              <p className="font-display text-sm leading-tight text-white uppercase sm:text-base">
                Made with love, baked with perfection
              </p>
            </motion.div>

            <TreatThumbnailStrip
              activeKey={activeTreat}
              onSelect={setActiveTreat}
            />

            <RatingPill />

            <Text variant="caption" className="max-w-sm text-cream/90 leading-relaxed lg:max-w-[260px] lg:text-chocolate/80">
              {spotlight.caption}
            </Text>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
