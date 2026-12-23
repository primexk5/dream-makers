import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
  FiVolume2,
  FiVolumeX,
} from 'react-icons/fi';
import { Button, Heading } from '../atoms';
import { SHOWCASE_VIDEOS } from '../../data/videos';
import { EASE, fadeUp, stagger, viewportOnce } from '../../animation';

const HIGHLIGHTS = ['Event catering', 'Party trays', 'Jos & beyond'];
const MOBILE_VIDEO_QUERY = '(max-width: 639px)';

export function VideoShowcaseSection({ onNavigate, onOpenOrderModal }) {
  const [activeId, setActiveId] = useState(SHOWCASE_VIDEOS[0].id);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const stripRef = useRef(null);

  const activeVideo =
    SHOWCASE_VIDEOS.find((video) => video.id === activeId) || SHOWCASE_VIDEOS[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      video.play().catch(() => {});
      return undefined;
    }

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
  }, [activeId]);

  const selectVideo = (id) => {
    if (id !== activeId) {
      setIsMuted(true);
      setActiveId(id);
    }

    // On mobile the video sits above the thumbnail strip, so bring it back
    // into view after choosing a clip.
    if (
      typeof window !== 'undefined' &&
      window.matchMedia(MOBILE_VIDEO_QUERY).matches
    ) {
      window.setTimeout(() => {
        const player = playerRef.current;
        if (!player) return;
        const top = player.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }, 80);
    }
  };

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

  const scrollStrip = (direction) => {
    stripRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return (
    <section className="relative isolate overflow-hidden bg-chocolate px-5 py-16 text-cream sm:px-8 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 -z-20 h-96 w-96 rounded-full bg-tangerine/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-[-6rem] -z-20 h-[28rem] w-[28rem] rounded-full bg-sunshine/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-8rem] -z-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D97757]/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[length:800px_800px] bg-center"
        style={{ backgroundImage: "url('/images/hero-pattern-light.svg')" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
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
              From smoky party jollof and rich egusi soup to packed trays and celebration
              moments, here&apos;s a glimpse of Dreammakers Villa in action across Jos.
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
            className="relative order-1 mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:order-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[3rem] bg-gradient-to-br from-tangerine/35 via-sunshine/20 to-transparent blur-2xl"
            />
            <div
              ref={playerRef}
              className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl"
            >
              <video
                key={activeVideo.id}
                ref={videoRef}
                src={activeVideo.src}
                poster={activeVideo.poster}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                aria-label={`${activeVideo.title}: ${activeVideo.caption}`}
                className="h-full w-full bg-black object-contain"
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-chocolate/70 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-chocolate via-chocolate/55 to-transparent" />

              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-chocolate/55 px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />
                {activeVideo.tag}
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

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-base uppercase leading-tight text-white sm:text-lg">
                  {activeVideo.caption}
                </p>
                <p className="mt-1.5 font-sans text-[11px] font-semibold text-cream/75">
                  Tap the speaker for music
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
          className="mt-10 sm:mt-12"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-cream/60">
              More moments · {SHOWCASE_VIDEOS.length} clips
            </p>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll videos left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-cream transition-colors hover:bg-white/15 cursor-pointer"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll videos right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-cream transition-colors hover:bg-white/15 cursor-pointer"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={stripRef}
            className="no-scrollbar mt-4 flex snap-x gap-3 overflow-x-auto pb-2"
          >
            {SHOWCASE_VIDEOS.map((video) => {
              const isActive = video.id === activeId;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => selectVideo(video.id)}
                  aria-label={`Play video: ${video.title}`}
                  aria-pressed={isActive}
                  className={`group relative w-[112px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 bg-black text-left transition-all duration-200 sm:w-[132px] cursor-pointer ${
                    isActive
                      ? 'border-tangerine shadow-lg'
                      : 'border-white/10 hover:border-white/35'
                  }`}
                >
                  <div className="aspect-[9/16] w-full overflow-hidden">
                    <img
                      src={video.poster}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate via-chocolate/75 to-transparent p-2 pt-8">
                    <span className="block font-sans text-[8px] font-bold uppercase tracking-wider text-sunshine">
                      {video.tag}
                    </span>
                    <span className="mt-0.5 block font-sans text-[10px] font-bold leading-tight text-white">
                      {video.title}
                    </span>
                  </span>
                  {isActive && (
                    <span className="absolute left-2 top-2 rounded-full bg-tangerine px-2 py-0.5 font-sans text-[8px] font-bold uppercase tracking-wider text-white">
                      Playing
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
