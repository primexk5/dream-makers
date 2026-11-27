import { FiStar } from 'react-icons/fi';

export function RatingPill({ className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 bg-[#D9CFC2]/85 rounded-full px-3.5 py-1.5 ${className}`}
    >
      <div className="flex items-center -space-x-1.5">
        <span className="w-6 h-6 rounded-full bg-white text-leaf border border-chocolate/15 flex items-center justify-center text-[11px] font-bold shadow-xs">
          G
        </span>
        <span className="w-6 h-6 rounded-full bg-grape text-white border border-chocolate/15 flex items-center justify-center text-[11px] font-bold shadow-xs">
          f
        </span>
      </div>

      <div className="flex flex-col leading-tight text-left">
        <div className="flex items-center gap-1">
          <div className="flex items-center" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <FiStar key={i} className="w-3 h-3 fill-sunshine text-sunshine" />
            ))}
          </div>
          <span className="font-sans font-bold text-[11px] text-chocolate">4.9</span>
        </div>
        <span className="font-sans font-bold text-[10px] text-chocolate/80">
          98% Positive Feedback
        </span>
      </div>
    </div>
  );
}
