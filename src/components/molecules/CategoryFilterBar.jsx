import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

function FilterButton({ filter, isActive, onSelectFilter, mobile = false }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => onSelectFilter(filter.value)}
      className={`shrink-0 rounded-full font-sans font-bold transition-all duration-150 cursor-pointer ${
        mobile ? 'min-h-10 px-4 py-2.5 text-xs' : 'px-4 py-2 text-[11px] sm:px-5 sm:text-[13px]'
      } ${
        isActive
          ? 'bg-chocolate text-white shadow-xs'
          : 'bg-[#F6F4F2] text-chocolate/80 hover:bg-cream hover:text-chocolate'
      }`}
    >
      {filter.label}
    </button>
  );
}

export function CategoryFilterBar({
  filters = [],
  activeFilter,
  onSelectFilter,
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
}) {
  return (
    <div className="mt-6 sm:mt-7">
      {/* Mobile: single-row horizontal scrollable chips */}
      <div
        className="-mx-4 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:hidden"
        role="tablist"
        aria-label="Filter menu items"
      >
        {filters.map((filter) => (
          <FilterButton
            key={filter.value}
            filter={filter}
            isActive={activeFilter === filter.value}
            onSelectFilter={onSelectFilter}
            mobile
          />
        ))}
      </div>

      {/* Desktop: existing tabs with prev/next controls */}
      <div className="hidden flex-wrap items-center justify-center gap-2.5 sm:flex">
        <div
          className="no-scrollbar flex w-auto flex-nowrap flex-wrap items-center justify-center gap-2 overflow-visible pb-0"
          role="tablist"
          aria-label="Filter menu items"
        >
          {filters.map((filter) => (
            <FilterButton
              key={filter.value}
              filter={filter}
              isActive={activeFilter === filter.value}
              onSelectFilter={onSelectFilter}
            />
          ))}
        </div>

        {(onPrev || onNext) && (
          <div className="flex items-center gap-2 pl-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="Previous items"
              className="w-8 h-8 rounded-full border border-chocolate/25 bg-white text-chocolate/75 flex items-center justify-center transition-colors hover:border-chocolate hover:text-chocolate disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4 stroke-[2]" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              aria-label="Next items"
              className="w-8 h-8 rounded-full border border-chocolate/25 bg-white text-chocolate/75 flex items-center justify-center transition-colors hover:border-chocolate hover:text-chocolate disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
