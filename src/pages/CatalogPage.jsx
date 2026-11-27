import { ScrollReveal } from '../components/atoms';
import { MenuCatalogSection } from '../components/organisms';

export function CatalogPage({ config, onOpenOrderModal }) {
  return (
    <div className="bg-white">
      <ScrollReveal>
        <MenuCatalogSection
          key={config.id}
          title={config.title}
          items={config.items}
          filterBy="subCategory"
          allLabel="All Items"
          pageSize={6}
          onOrderClick={onOpenOrderModal}
        />
      </ScrollReveal>

      {config.highlights && config.highlights.length > 0 && (
        <ScrollReveal>
          <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.highlights.map((group) => (
              <div
                key={group.title}
                className={`bg-[#F7F5F3] rounded-2xl p-6 sm:p-7 ${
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
                      className="px-3.5 py-1.5 rounded-full bg-white text-chocolate font-sans font-bold text-xs hover:bg-tangerine hover:text-white transition-colors cursor-pointer shadow-xs"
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
    </div>
  );
}
