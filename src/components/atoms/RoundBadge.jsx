import { useId } from 'react';

export function RoundBadge({
  text = 'FOR EVERY CELEBRATION • ',
  size = 112,
  className = '',
}) {
  const circleId = `celebration-badge-${useId().replace(/:/g, '')}`;
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="For every celebration"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-badge-spin overflow-visible"
      >
        <defs>
          <path
            id={circleId}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#6E5A50"
          fontSize="9"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
          letterSpacing="3.4"
        >
          <textPath href={`#${circleId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div
        className="absolute rounded-full bg-sunshine/40 border border-chocolate/15"
        style={{ width: size * 0.48, height: size * 0.48 }}
      />
    </div>
  );
}

