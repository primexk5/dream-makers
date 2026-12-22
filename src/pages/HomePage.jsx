import { ScrollReveal } from '../components/atoms';
import {
  BrandEssenceSection,
  CategoryShowcase,
  HeroSection,
  MenuCatalogSection,
  OwnerStorySection,
  VideoShowcaseSection,
} from '../components/organisms';
import { ALL_MENU_ITEMS } from '../data/catalog';

export function HomePage({ onNavigate, onOpenOrderModal }) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} onOpenOrderModal={onOpenOrderModal} />

      <OwnerStorySection />

      <ScrollReveal>
        <VideoShowcaseSection
          onNavigate={onNavigate}
          onOpenOrderModal={onOpenOrderModal}
        />
      </ScrollReveal>

      <ScrollReveal>
        <BrandEssenceSection />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <CategoryShowcase
          onNavigate={onNavigate}
          onOpenOrderModal={onOpenOrderModal}
        />
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <MenuCatalogSection
          title="Our Premium Menu"
          items={ALL_MENU_ITEMS}
          filterBy="category"
          allLabel="All Items"
          pageSize={3}
          onOrderClick={onOpenOrderModal}
        />
      </ScrollReveal>
    </>
  );
}
