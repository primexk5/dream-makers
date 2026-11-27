import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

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
    <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6 sm:mt-7">
      <div
        className="no-scrollbar flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
        role="tablist"
        aria-label="Filter menu items"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectFilter(filter.value)}
              className={`shrink-0 px-4 py-2 rounded-full font-sans font-bold text-[11px] sm:px-5 sm:text-[13px] transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-chocolate text-white shadow-xs'
                  : 'bg-[#F6F4F2] text-chocolate/80 hover:bg-cream hover:text-chocolate'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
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
  );
}
