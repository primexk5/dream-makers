const BADGE_SIZES = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

export function Logo({ variant = 'badge', size = 'md', className = '' }) {
  if (variant === 'full') {
    return (
      <img
        src="/images/logo.jpg"
        alt="DreammakersVilla Cakes and Events logo"
        className={`h-auto w-full max-w-[290px] object-contain ${className}`}
      />
    );
  }

  return (
    <img
      src="/images/logo.jpg"
      alt="DreammakersVilla logo"
      className={`${BADGE_SIZES[size] || BADGE_SIZES.md} rounded-full bg-white object-cover p-0.5 ${className}`}
    />
  );
}
