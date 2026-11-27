import { useState } from 'react';
import { FiImage } from 'react-icons/fi';
import { Button, Heading, ScrollReveal, Sticker } from '../components/atoms';
import {
  AlumniShowcase,
  PastWorksGalleryModal,
} from '../components/organisms';

export function AlumniPage({ onNavigate, onOpenOrderModal }) {
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <div className="bg-white">
      <section className="w-full bg-cream">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-12 flex flex-col gap-4">
          <p className="font-sans font-bold text-xs uppercase tracking-widest text-tangerine">
            DreammakersVilla Academy
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Heading as="h1" size="hero">
              ALUMNI
            </Heading>
            <Sticker label="CLASS ACTS" color="grape" rotate="rotate-3" />
          </div>
          <div className="flex w-full flex-col items-stretch gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-sans font-semibold text-sm sm:text-base text-chocolate/75 max-w-2xl leading-relaxed">
              Our graduates are baking, catering, decorating and leading kitchens across Plateau and beyond. This is their community.
            </p>
            <Button
              variant="secondary"
              className="w-full shrink-0 sm:w-auto"
              onClick={() => setGalleryOpen(true)}
            >
              <FiImage className="w-4 h-4" />
              VIEW PAST WORKS
            </Button>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <AlumniShowcase onNavigate={onNavigate} onOpenOrderModal={onOpenOrderModal} />
      </ScrollReveal>
      <PastWorksGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
    </div>
  );
}
