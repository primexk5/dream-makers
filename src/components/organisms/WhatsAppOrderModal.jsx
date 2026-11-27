import { useEffect, useRef, useState } from 'react';
import { FiExternalLink, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { AnimatePresence, motion } from 'motion/react';
import { CardSurface, Heading } from '../atoms';
import { BRAND, buildWhatsAppUrl } from '../../tokens/brand';
import { EASE } from '../../animation';

const ORDER_CATEGORIES = [
  { value: 'Custom Cake', label: 'Cake' },
  { value: 'Pastries & Small Chops', label: 'Pastries' },
  { value: 'Foods & Catering', label: 'Foods' },
  { value: 'Drinks & Ice Cream', label: 'Drinks' },
  { value: 'Event Services', label: 'Events' },
  { value: 'Culinary Training', label: 'Training' },
];

export function WhatsAppOrderModal({ isOpen, initialItem, onClose }) {
  const [category, setCategory] = useState('Custom Cake');
  const [itemName, setItemName] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [phoneIndex, setPhoneIndex] = useState(0);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    if (initialItem?.name) {
      setItemName(initialItem.name);
      const cat = String(initialItem.category || '').toLowerCase();
      if (cat.includes('pastr') || cat.includes('small')) setCategory('Pastries & Small Chops');
      else if (cat.includes('food')) setCategory('Foods & Catering');
      else if (cat.includes('drink')) setCategory('Drinks & Ice Cream');
      else if (cat.includes('event')) setCategory('Event Services');
      else if (cat.includes('train')) setCategory('Culinary Training');
      else setCategory('Custom Cake');
    } else {
      setItemName('');
      setCustomerName('');
      setNotes('');
      setCategory('Custom Cake');
      setPhoneIndex(0);
    }
  }, [isOpen, initialItem]);

  const composedMessage = [
    `Hello ${BRAND.name}!`,
    customerName ? `My name is ${customerName}.` : null,
    `I'm interested in: ${itemName || category} (${category}).`,
    notes ? `Details / Date: ${notes}` : null,
  ]
    .filter(Boolean)
    .join(' ');

  const whatsappUrl = buildWhatsAppUrl(composedMessage, phoneIndex);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="order-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-chocolate/60 backdrop-blur-[2px] flex items-end justify-center p-3 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <CardSurface
            as={motion.div}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE }}
            variant="surface"
            rounded="rounded-3xl"
            padding="p-6 sm:p-8"
            className="w-full max-w-lg relative shadow-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-chocolate/15"
          >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close order dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream flex items-center justify-center text-chocolate hover:bg-sunshine cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="flex flex-col gap-5">
          <div className="pr-10">
            <Heading id="order-modal-title" as="h2" size="h3">
              ORDER / ENQUIRE
            </Heading>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {ORDER_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  aria-label={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    category === cat.value
                      ? 'bg-chocolate text-white'
                      : 'bg-[#F6F4F2] text-chocolate hover:bg-cream'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="order-name"
                className="font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
              >
                Name
              </label>
              <input
                id="order-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ada"
                className="w-full rounded-xl border border-chocolate/20 bg-cream/60 px-4 py-2.5 text-base font-semibold text-chocolate placeholder:text-chocolate/40 focus:outline-none focus:border-tangerine"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="order-item"
                className="font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
              >
                Item
              </label>
              <input
                id="order-item"
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="Cake, food, event..."
                className="w-full rounded-xl border border-chocolate/20 bg-cream/60 px-4 py-2.5 text-base font-semibold text-chocolate placeholder:text-chocolate/40 focus:outline-none focus:border-tangerine"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="order-notes"
              className="font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
            >
              Details
            </label>
            <textarea
              id="order-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Date, qty, flavour..."
              className="w-full rounded-xl border border-chocolate/20 bg-cream/60 px-4 py-2.5 text-base font-semibold text-chocolate placeholder:text-chocolate/40 focus:outline-none focus:border-tangerine resize-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-sans font-bold text-xs uppercase tracking-wider text-chocolate">
              Line
            </span>
            <div className="flex flex-wrap gap-2">
              {BRAND.phones.map((phone, idx) => (
                <button
                  key={phone.display}
                  type="button"
                  onClick={() => setPhoneIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    phoneIndex === idx ? 'bg-tangerine text-white' : 'bg-[#F6F4F2] text-chocolate'
                  }`}
                >
                  {phone.display}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              aria-label="Send order on WhatsApp"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-chocolate hover:bg-tangerine text-white font-sans font-bold text-sm py-3 px-6 rounded-full transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              SEND
            </a>
            <a
              href={BRAND.links.whatsappBusiness}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open official WhatsApp link"
              className="inline-flex items-center justify-center gap-1.5 bg-[#F6F4F2] hover:bg-cream text-chocolate font-sans font-bold text-xs py-3 px-4 rounded-full transition-colors"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              OFFICIAL
            </a>
          </div>
        </div>
          </CardSurface>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
