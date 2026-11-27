const STICKER_TONES = {
  leaf: 'bg-leaf/10 text-leaf border-leaf/20',
  tangerine: 'bg-tangerine/10 text-tangerine border-tangerine/25',
  grape: 'bg-grape/10 text-grape border-grape/20',
  sunshine: 'bg-sunshine/20 text-chocolate border-sunshine/50',
};

export function Sticker({ label, color = 'leaf', className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center px-3 py-1 rounded-full border font-sans font-bold text-[10px] uppercase tracking-[0.18em] ${
        STICKER_TONES[color] || STICKER_TONES.leaf
      } ${className}`}
    >
      {label}
    </span>
  );
}
