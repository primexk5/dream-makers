import { BRAND } from '../../tokens/brand';

export function AnnouncementBar() {
  return (
    <div className="w-full bg-grape text-white border-b-[2.5px] border-chocolate py-1.5 sm:py-2 px-4 text-center">
      <p className="font-sans font-bold text-[10px] leading-snug sm:text-xs sm:uppercase sm:tracking-widest">
        {BRAND.announcement}
      </p>
    </div>
  );
}

