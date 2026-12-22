import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FiMapPin, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { Button, Heading } from '../atoms';
import { EASE, fadeUp, stagger, viewportOnce } from '../../animation';

const VIDEO_SRC = '/vid/dreammakers-in-action.mp4';
const VIDEO_POSTER = '/vid/dreammakers-in-action-poster.jpg';

const HIGHLIGHTS = ['Event catering', 'Freshly prepared', 'Jos & beyond'];

export function VideoShowcaseSection({ onNavigate, onOpenOrderModal }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      video.volume = 0.85;
      try {
        await video.play();
      } catch {
        // Browser blocked unmuted playback — keep the video running muted.
        video.muted = true;
        setIsMuted(true);
      }
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-chocolate px-5 py-16 text-cream sm:px-8 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-tangerine/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sunshine/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-[11px] font-bold uppercase tracking-widest text-sunshine sm:text-sm"
          >
            On location
          </motion.p>

          <motion.div variants={fadeUp}>
            <Heading as="h2" size="h1" color="cream" className="mt-3">
              See us in action
            </Heading>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl font-sans text-sm font-semibold leading-relaxed text-cream/80 sm:text-base lg:mx-0"
          >
            From event catering and vendor trays to freshly prepared small chops, here&apos;s a
            glimpse of the energy and care Dreammakers Villa brings to every celebration in Jos.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {HIGHLIGHTS.map((highlight) => (
              <span
                key={highlight}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-cream/90 backdrop-blur-sm"
              >
                <FiMapPin className="h-3 w-3 text-sunshine" />
                {highlight}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <Button
              variant="tangerine"
              size="lg"
              onClick={() => onNavigate?.('events')}
            >
              Plan Your Event
            </Button>
            {onOpenOrderModal && (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onOpenOrderModal()}
              >
                Order on WhatsApp
              </Button>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: EASE }}
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:order-2"
        >
          <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              poster={VIDEO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Dreammakers Villa catering team serving guests at an event in Jos"
              className="h-full w-full object-cover"
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-chocolate/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-chocolate via-chocolate/55 to-transparent" />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-chocolate/55 px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />
              On location
            </span>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Turn background music on' : 'Mute background music'}
              aria-pressed={!isMuted}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-chocolate/60 text-white backdrop-blur-md transition-colors hover:bg-tangerine cursor-pointer"
            >
              {isMuted ? (
                <FiVolumeX className="h-4 w-4" />
              ) : (
                <FiVolume2 className="h-4 w-4" />
              )}
            </button>

            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-base uppercase leading-tight text-white sm:text-lg">
                Serving smiles,
                <br />
                one tray at a time
              </p>
              <p className="mt-1.5 font-sans text-[11px] font-semibold text-cream/75">
                Tap the speaker for music
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
