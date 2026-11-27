import { motion } from 'motion/react';
import { EASE, viewportOnce } from '../../animation';

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 36,
  blur = true,
  ...rest
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? 'blur(6px)' : 'none' }}
      whileInView={{ opacity: 1, y: 0, filter: blur ? 'blur(0px)' : 'none' }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
