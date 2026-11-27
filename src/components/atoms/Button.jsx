import { motion } from 'motion/react';

const VARIANT_CLASSES = {
  primary: 'bg-chocolate text-white hover:bg-chocolate/90',
  secondary: 'bg-white text-chocolate border border-chocolate/15 hover:bg-cream',
  tangerine: 'bg-tangerine text-white hover:bg-tangerine/90',
  ghost: 'bg-transparent text-chocolate hover:text-tangerine underline-offset-4 hover:underline',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-[11px] min-h-10',
  md: 'px-6 py-2.5 text-xs min-h-11',
  lg: 'px-7 py-3 text-sm min-h-12',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  type = 'button',
  onClick,
  className = '',
  children,
  ...rest
}) {
  const isGhost = variant === 'ghost';
  const combined = `inline-flex items-center justify-center gap-2 rounded-xl font-sans font-bold uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangerine ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${isGhost ? 'text-xs' : SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.025 },
    whileTap: { scale: 0.96 },
    transition: { type: 'spring', stiffness: 400, damping: 24 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
        onClick={onClick}
        className={combined}
        {...motionProps}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={combined}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
