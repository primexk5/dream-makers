import { useState } from 'react';
import { ScrollReveal } from '../components/atoms';
import { ImageLightbox } from '../components/molecules';
import { MenuCatalogSection } from '../components/organisms';
import { CATEGORY_GALLERIES } from '../data/images';

const GALLERY_HEADINGS = {
  foods: 'Fresh from our kitchen',
  pastries: 'Fresh from our bakery & small chops',
  events: 'Fresh from our events',
  training: 'Inside our training kitchen',
};

export function CatalogPage({ config, onOpenOrderModal }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const gallery = CATEGORY_GALLERIES[config.id] || [];
  const galleryHeading = GALLERY_HEADINGS[config.id] || 'From our kitchen';

  return (
    <div className="bg-white">
      <ScrollReveal>
        <MenuCatalogSection
          key={config.id}
          title={config.title}
          items={config.items}
          filterBy="subCategory"
          allLabel="All Items"
          pageSize={9}
          onOrderClick={onOpenOrderModal}
        />
      </ScrollReveal>

      {config.highlights && config.highlights.length > 0 && (
        <ScrollReveal>
          <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 pb-14">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-tangerine">
                Quick Order Menu
              </p>
              <p className="font-sans text-xs font-semibold text-chocolate/60">
                Tap any item below to start a WhatsApp enquiry.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.highlights.map((group) => (
                <div
                  key={group.title}
                  className={`bg-[#F7F5F3] rounded-2xl p-5 sm:p-7 ${
                    config.highlights.length === 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <h3 className="font-sans font-bold text-base text-chocolate mb-4">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() =>
                          onOpenOrderModal({ name: label, category: config.id })
                        }
                        className="min-h-10 px-3.5 py-2 rounded-full bg-white text-chocolate font-sans font-bold text-xs hover:bg-tangerine hover:text-white transition-colors cursor-pointer shadow-xs"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {gallery.length > 0 && (
        <ScrollReveal>
          <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 pb-16">
            <div className="rounded-3xl bg-[#F7F5F3] p-5 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-tangerine">
                    Gallery
                  </p>
                  <h3 className="mt-1 font-display text-xl uppercase tracking-tight text-chocolate sm:text-2xl">
                    {galleryHeading}
                  </h3>
                </div>
                <p className="font-sans text-xs font-semibold text-chocolate/60">
                  Tap any photo to view it full size.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {gallery.map((photo) => (
                  <button
                    key={photo.title}
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`View full image: ${photo.title}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-cream text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangerine"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/90 via-chocolate/45 to-transparent px-3 pb-2.5 pt-8 font-sans text-[10px] font-bold text-white sm:text-[11px]">
                      {photo.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      <ImageLightbox
        imageSrc={selectedPhoto?.src}
        title={selectedPhoto?.title}
        subtitle="Dreammakers Villa Gallery"
        isOpen={Boolean(selectedPhoto)}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
