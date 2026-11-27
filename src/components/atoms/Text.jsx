const TEXT_VARIANTS = {
  lead: 'text-sm sm:text-lg font-bold leading-relaxed text-chocolate',
  body: 'text-sm sm:text-base font-semibold leading-relaxed text-chocolate/90',
  strong: 'text-sm sm:text-base font-bold leading-relaxed text-chocolate',
  eyebrow: 'text-[11px] sm:text-sm font-bold uppercase tracking-wider text-tangerine',
  caption: 'text-xs sm:text-sm font-semibold text-chocolate/75',
};

export function Text({
  as: Component = 'p',
  variant = 'body',
  className = '',
  children,
}) {
  return (
    <Component className={`${TEXT_VARIANTS[variant] || TEXT_VARIANTS.body} ${className}`}>
      {children}
    </Component>
  );
}

