const SIZE_STYLES = {
  hero: 'text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[0.95] tracking-tight',
  h1: 'text-[2rem] sm:text-4xl md:text-5xl leading-[1] tracking-tight',
  h2: 'text-[1.35rem] sm:text-3xl md:text-4xl leading-[1.08] tracking-tight',
  h3: 'text-lg sm:text-2xl leading-[1.15]',
  h4: 'text-base sm:text-lg leading-[1.2]',
};

const COLOR_STYLES = {
  chocolate: 'text-chocolate',
  tangerine: 'text-tangerine',
  cream: 'text-cream',
  sunshine: 'text-sunshine',
};

export function Heading({
  as: Component = 'h2',
  size = 'h2',
  color = 'chocolate',
  uppercase = true,
  className = '',
  children,
}) {
  return (
    <Component
      className={`font-display font-normal ${SIZE_STYLES[size] || SIZE_STYLES.h2} ${
        COLOR_STYLES[color] || COLOR_STYLES.chocolate
      } ${uppercase ? 'uppercase' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}

