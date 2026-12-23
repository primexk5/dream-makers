import { motion } from 'motion/react';
import { FaWhatsapp } from 'react-icons/fa6';

export function StickyWhatsAppButton({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.4 }}
      className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5"
    >
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="Order on WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="inline-flex items-center gap-2 bg-chocolate hover:bg-tangerine text-white border border-sunshine/40 font-sans font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg transition-colors cursor-pointer sm:px-5"
      >
        <FaWhatsapp className="w-5 h-5 text-sunshine sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">Order on WhatsApp</span>
      </motion.button>
    </motion.div>
  );
}
