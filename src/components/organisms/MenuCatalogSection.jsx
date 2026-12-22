import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';
import { CategoryFilterBar, ProductCard } from '../molecules';
import { stagger, viewportOnce } from '../../animation';

const MOBILE_QUERY = '(max-width: 639px)';

export function MenuCatalogSection({
  title,
  items = [],
  filterBy = 'subCategory',
  allLabel = 'All Items',
  pageSize = 3,
  onOrderClick,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [pageIndex, setPageIndex] = useState(0);
  const [mobileCount, setMobileCount] = useState(pageSize);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = () => setIsMobile(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const filters = useMemo(() => {
    const seen = new Set();
    const dynamicTabs = [];
    for (const item of items) {
      const val = item[filterBy];
      if (val && !seen.has(val)) {
        seen.add(val);
        dynamicTabs.push({
          value: val,
          label: filterBy === 'category' ? val.charAt(0).toUpperCase() + val.slice(1) : val,
        });
      }
    }
    return [{ value: 'all', label: allLabel }, ...dynamicTabs];
  }, [items, filterBy, allLabel]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((item) => item[filterBy] === activeFilter);
  }, [items, filterBy, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const visibleItems = isMobile
    ? filteredItems.slice(0, mobileCount)
    : filteredItems.slice(
        safePageIndex * pageSize,
        safePageIndex * pageSize + pageSize
      );
  const hasMoreMobile = isMobile && visibleItems.length < filteredItems.length;
  const activeFilterLabel =
    filters.find((filter) => filter.value === activeFilter)?.label || 'items';
  const showMoreLabel =
    activeFilter === 'all' ? 'Show more items' : `Show more ${activeFilterLabel.toLowerCase()}`;

  const handleSelectFilter = (value) => {
    setActiveFilter(value);
    setPageIndex(0);
    setMobileCount(pageSize);
  };

  const handlePrev = () => {
    if (totalPages > 1) {
      setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
      return;
    }
    const idx = filters.findIndex((f) => f.value === activeFilter);
    const prevIdx = (idx - 1 + filters.length) % filters.length;
    handleSelectFilter(filters[prevIdx].value);
  };

  const handleNext = () => {
    if (totalPages > 1) {
      setPageIndex((prev) => (prev + 1) % totalPages);
      return;
    }
    const idx = filters.findIndex((f) => f.value === activeFilter);
    const nextIdx = (idx + 1) % filters.length;
    handleSelectFilter(filters[nextIdx].value);
  };

  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
        <h2 className="font-display text-[1.75rem] sm:text-4xl text-chocolate text-center tracking-tight">
          {title}
        </h2>

        {filters.length > 1 && (
          <CategoryFilterBar
            filters={filters}
            activeFilter={activeFilter}
            onSelectFilter={handleSelectFilter}
            onPrev={filters.length > 1 || totalPages > 1 ? handlePrev : undefined}
            onNext={filters.length > 1 || totalPages > 1 ? handleNext : undefined}
            canPrev={totalPages > 1 || filters.length > 1}
            canNext={totalPages > 1 || filters.length > 1}
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${safePageIndex}`}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            animate={isMobile ? 'show' : undefined}
            exit={{ opacity: 0, y: -12 }}
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 mt-7 sm:mt-10"
          >
            {visibleItems.map((item) => (
              <ProductCard key={item.id} item={item} onOrderClick={onOrderClick} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length > 0 && (
          <>
            {/* Mobile: load more in place instead of tiny pagination arrows */}
            <div className="mt-8 flex flex-col items-center gap-2 sm:hidden">
              {hasMoreMobile ? (
                <>
                  <button
                    type="button"
                    onClick={() => setMobileCount((count) => count + pageSize)}
                    className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-chocolate px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-tangerine cursor-pointer"
                  >
                    {showMoreLabel}
                    <FiChevronDown className="h-4 w-4 stroke-[2.5]" />
                  </button>
                  <p className="text-center font-sans font-bold text-xs text-chocolate/50">
                    Showing {visibleItems.length} of {filteredItems.length}
                  </p>
                </>
              ) : (
                <p className="text-center font-sans font-bold text-xs text-chocolate/50">
                  Showing all {filteredItems.length}
                </p>
              )}
            </div>

            <p className="hidden text-center font-sans font-bold text-xs text-chocolate/50 mt-8 sm:block">
              Showing {safePageIndex * pageSize + 1}–{safePageIndex * pageSize + visibleItems.length} of {filteredItems.length}
              {totalPages > 1 && ` · Page ${safePageIndex + 1} of ${totalPages}`}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
