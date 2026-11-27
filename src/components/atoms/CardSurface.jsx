const SURFACE_BG = {
  surface: 'bg-surface',
  cream: 'bg-cream',
  sky: 'bg-sky/40',
  sunshine: 'bg-sunshine/20',
  blush: 'bg-blush/35',
  tangerine: 'bg-tangerine/10 text-chocolate',
  grape: 'bg-grape/10 text-chocolate',
};

export function CardSurface({
  as: Component = 'div',
  variant = 'surface',
  padding = 'p-6 sm:p-8',
  rounded = 'rounded-2xl',
  className = '',
  children,
  ...rest
}) {
  return (
    <Component
      className={`${SURFACE_BG[variant] || SURFACE_BG.surface} border border-chocolate/10 soft-shadow ${rounded} ${padding} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
