import { useEffect, useRef, useState } from 'react';
import {
  FiAlertCircle,
  FiCalendar,
  FiCheck,
  FiClipboard,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiPhone,
  FiShoppingBag,
  FiSmartphone,
  FiTag,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { AnimatePresence, motion } from 'motion/react';
import { CardSurface, Heading } from '../atoms';
import { BRAND, buildWhatsAppUrl, buildWhatsAppWebUrl, isMobileDevice } from '../../tokens/brand';
import { EASE } from '../../animation';
import {
  buildOrderMessage,
  copyImage,
  createOrderImage,
  downloadBlob,
  getOrderImageFilename,
  toImageBlob,
} from '../../utils/order';
import { validateOrderValues } from '../../utils/orderValidation';

const ORDER_CATEGORIES = [
  { value: 'Custom Cake', label: 'Cake' },
  { value: 'Pastries & Small Chops', label: 'Pastries' },
  { value: 'Foods & Catering', label: 'Foods' },
  { value: 'Drinks & Ice Cream', label: 'Drinks' },
  { value: 'Event Services', label: 'Events' },
  { value: 'Culinary Training', label: 'Training' },
];

function getInitialCategory(item) {
  const cat = String(item?.category || '').toLowerCase();
  if (cat.includes('pastr') || cat.includes('small')) return 'Pastries & Small Chops';
  if (cat.includes('food')) return 'Foods & Catering';
  if (cat.includes('drink')) return 'Drinks & Ice Cream';
  if (cat.includes('event')) return 'Event Services';
  if (cat.includes('train')) return 'Culinary Training';
  return 'Custom Cake';
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-tangerine">
      <FiAlertCircle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function WhatsAppOrderModal({ isOpen, initialItem, onClose }) {
  const [category, setCategory] = useState(() => getInitialCategory(initialItem));
  const [itemName, setItemName] = useState(() => initialItem?.name || '');
  const [itemPrice, setItemPrice] = useState(() => initialItem?.price || '');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [phoneIndex, setPhoneIndex] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState('');
  const [statusIsError, setStatusIsError] = useState(false);
  const [popupBlockedUrl, setPopupBlockedUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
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
    showStatus('');
    setPopupBlockedUrl('');
    setErrors({});
    setAttempted(false);
    setIsSending(false);
    setCustomerName('');
    setCustomerPhone('');
    setPickupDate('');
    setEventDate('');
    setNotes('');
    setPhoneIndex(0);
    setItemName('');
    setItemPrice('');
    setCategory('Custom Cake');

    if (initialItem?.name) {
      setItemName(initialItem.name);
      setItemPrice(initialItem.price || '');
      setCategory(getInitialCategory(initialItem));
    }
  }, [isOpen, initialItem]);

  const formValues = {
    category,
    itemName,
    customerName,
    customerPhone,
    pickupDate,
    eventDate,
    notes,
  };

  const order = {
    ...formValues,
    price: itemPrice,
    customerName: customerName || 'Not provided',
    customerPhone: customerPhone || 'Not provided',
    pickupDate: pickupDate || 'To be confirmed',
  };
  const composedMessage = buildOrderMessage(order);
  const whatsappUrl = buildWhatsAppUrl(composedMessage, phoneIndex);
  const whatsappWebUrl = buildWhatsAppWebUrl(composedMessage, phoneIndex);

  const showStatus = (message, isError = false) => {
    setStatus(message);
    setStatusIsError(isError);
  };

  const fieldSetters = {
    category: setCategory,
    itemName: setItemName,
    customerName: setCustomerName,
    customerPhone: setCustomerPhone,
    pickupDate: setPickupDate,
    eventDate: setEventDate,
    notes: setNotes,
  };

  const fieldIds = {
    category: 'order-category',
    itemName: 'order-item',
    customerName: 'order-name',
    customerPhone: 'order-phone',
    pickupDate: 'order-pickup',
    eventDate: 'order-event-date',
    notes: 'order-notes',
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-cream/60 px-4 py-2.5 text-base font-semibold text-chocolate placeholder:text-chocolate/40 focus:outline-none focus:border-tangerine ${
      errors[field] ? 'border-tangerine' : 'border-chocolate/20'
    }`;

  const runValidation = (values = formValues) => {
    const result = validateOrderValues(values);
    setErrors(result.errors);
    return result;
  };

  const handleFieldChange = (field, value) => {
    fieldSetters[field](value);
    const nextValues = { ...formValues, [field]: value };

    if (field === 'category' && value !== 'Event Services') {
      setEventDate('');
      nextValues.eventDate = '';
    }

    if (attempted) {
      const result = runValidation(nextValues);
      if (result.isValid) showStatus('');
    }
  };

  const handleFieldBlur = (field) => {
    const result = validateOrderValues(formValues);
    setErrors((previous) => {
      const next = { ...previous };
      if (result.errors[field]) next[field] = result.errors[field];
      else delete next[field];
      return next;
    });
  };

  const validateForSend = () => {
    setAttempted(true);
    const result = runValidation();

    if (!result.isValid) {
      showStatus('Please correct the highlighted fields.', true);
      const firstField = Object.keys(result.errors)[0];
      document.getElementById(fieldIds[firstField])?.focus();
      return false;
    }

    showStatus('');
    return true;
  };

  const handleCopy = async () => {
    if (!validateForSend()) return;
    setPopupBlockedUrl('');
    try {
      const blob = await toImageBlob(await createOrderImage(order));
      const copied = await copyImage(blob);
      showStatus(
        copied
          ? 'Order image copied to clipboard.'
          : 'Could not copy the image. Use IMAGE to download it instead.',
        !copied
      );
    } catch {
      showStatus('Could not create the order image. Please try again.', true);
    }
  };

  const handleDownload = async () => {
    if (!validateForSend()) return;
    setPopupBlockedUrl('');
    setIsSending(true);
    showStatus('');
    try {
      const blob = await createOrderImage(order);
      const filename = getOrderImageFilename(order);
      downloadBlob(blob, filename);
      showStatus('Order image downloaded and ready to attach.');
    } catch {
      showStatus('Could not create the order image. Please try again.', true);
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = async ({ useWeb = false } = {}) => {
    if (!validateForSend()) return;
    setIsSending(true);
    setPopupBlockedUrl('');
    showStatus('');

    const onMobile = isMobileDevice();
    const targetUrl = !onMobile && useWeb ? whatsappWebUrl : whatsappUrl;
    let desktopPopupBlocked = false;

    // On desktop, open WhatsApp synchronously inside the click gesture before any
    // await or setTimeout so browsers do not block the new tab.
    if (!onMobile) {
      const popup = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      desktopPopupBlocked = !popup;
      setPopupBlockedUrl(desktopPopupBlocked ? targetUrl : '');
    }

    let imageDownloaded = false;
    let imageCopied = false;

    try {
      const image = await createOrderImage(order);
      const blob = await toImageBlob(image);
      downloadBlob(blob, getOrderImageFilename(order));
      imageDownloaded = true;
      imageCopied = await copyImage(blob);
    } catch {
      imageDownloaded = false;
      imageCopied = false;
    }

    setIsSending(false);

    if (onMobile) {
      showStatus(
        imageDownloaded
          ? 'Opening WhatsApp. Order image saved to your device.'
          : 'Opening WhatsApp.'
      );
      window.setTimeout(() => {
        window.location.href = targetUrl;
      }, 120);
      return;
    }

    if (desktopPopupBlocked) {
      showStatus(
        'Your browser blocked the WhatsApp tab. Click "Open WhatsApp Chat" below to continue.',
        true
      );
      return;
    }

    const destinationLabel = useWeb ? 'WhatsApp Web' : 'WhatsApp';
    showStatus(
      imageCopied
        ? `${destinationLabel} opened in a new tab. Order image copied — paste it in the chat.`
        : imageDownloaded
          ? `${destinationLabel} opened in a new tab. Order image downloaded — attach it in the chat if needed.`
          : `${destinationLabel} opened in a new tab.`
    );
  };

  const todayMin = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
  })();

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
            padding="p-5 sm:p-8"
            className="w-full max-w-lg relative shadow-2xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-chocolate/15"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close order dialog"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-cream flex items-center justify-center text-chocolate hover:bg-sunshine cursor-pointer"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="pr-10">
                <Heading id="order-modal-title" as="h2" size="h3">
                  ORDER / ENQUIRE
                </Heading>
              </div>

              <div
                id="order-category"
                tabIndex={-1}
                aria-describedby={errors.category ? 'order-category-error' : undefined}
                className="flex flex-col gap-2 outline-none"
              >
                <span className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate">
                  <FiTag className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                  Category
                </span>
                <div className="flex flex-wrap gap-2">
                  {ORDER_CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      aria-label={cat.value}
                      aria-pressed={category === cat.value}
                      onClick={() => handleFieldChange('category', cat.value)}
                      className={`min-h-10 px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        category === cat.value
                          ? 'bg-chocolate text-white'
                          : 'bg-[#F6F4F2] text-chocolate hover:bg-cream'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <FieldError id="order-category-error" message={errors.category} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-name"
                    className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                  >
                    <FiUser className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                    Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => handleFieldChange('customerName', e.target.value)}
                    onBlur={() => handleFieldBlur('customerName')}
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={errors.customerName ? 'order-name-error' : undefined}
                    placeholder="Ada"
                    className={inputClass('customerName')}
                  />
                  <FieldError id="order-name-error" message={errors.customerName} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-phone"
                    className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                  >
                    <FiSmartphone className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                    Your phone
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={customerPhone}
                    onChange={(e) => handleFieldChange('customerPhone', e.target.value)}
                    onBlur={() => handleFieldBlur('customerPhone')}
                    aria-invalid={Boolean(errors.customerPhone)}
                    aria-describedby={errors.customerPhone ? 'order-phone-error' : undefined}
                    placeholder="0803..."
                    className={inputClass('customerPhone')}
                  />
                  <FieldError id="order-phone-error" message={errors.customerPhone} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-item"
                    className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                  >
                    <FiShoppingBag className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                    Item
                  </label>
                  <input
                    id="order-item"
                    type="text"
                    value={itemName}
                    onChange={(e) => handleFieldChange('itemName', e.target.value)}
                    onBlur={() => handleFieldBlur('itemName')}
                    aria-invalid={Boolean(errors.itemName)}
                    aria-describedby={errors.itemName ? 'order-item-error' : undefined}
                    placeholder="Cake, food, event..."
                    className={inputClass('itemName')}
                  />
                  <FieldError id="order-item-error" message={errors.itemName} />
                  {itemPrice && !errors.itemName && (
                    <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[11px] text-tangerine">
                      <FiTag className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" />
                      Listed price: {itemPrice}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-pickup"
                    className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                  >
                    <FiCalendar className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                    {category === 'Culinary Training' ? 'Preferred start date' : 'Pickup date'}
                  </label>
                  <input
                    id="order-pickup"
                    type="date"
                    min={todayMin}
                    value={pickupDate}
                    onChange={(e) => handleFieldChange('pickupDate', e.target.value)}
                    onBlur={() => handleFieldBlur('pickupDate')}
                    aria-invalid={Boolean(errors.pickupDate)}
                    aria-describedby={errors.pickupDate ? 'order-pickup-error' : undefined}
                    className={inputClass('pickupDate')}
                  />
                  <FieldError id="order-pickup-error" message={errors.pickupDate} />
                </div>
              </div>

              <AnimatePresence initial={false}>
                {category === 'Event Services' && (
                  <motion.div
                    key="event-date-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-1.5 pt-1">
                      <label
                        htmlFor="order-event-date"
                        className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                      >
                        <FiCalendar className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                        Event date
                      </label>
                      <input
                        id="order-event-date"
                        type="date"
                        min={pickupDate || todayMin}
                        value={eventDate}
                        onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                        onBlur={() => handleFieldBlur('eventDate')}
                        aria-invalid={Boolean(errors.eventDate)}
                        aria-describedby={errors.eventDate ? 'order-event-date-error' : undefined}
                        className={inputClass('eventDate')}
                      />
                      <FieldError id="order-event-date-error" message={errors.eventDate} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="order-notes"
                  className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate"
                >
                  <FiFileText className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                  Details
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  onBlur={() => handleFieldBlur('notes')}
                  aria-invalid={Boolean(errors.notes)}
                  aria-describedby={errors.notes ? 'order-notes-error' : undefined}
                  placeholder="Qty, flavour, colour..."
                  className={`${inputClass('notes')} resize-none`}
                />
                <FieldError id="order-notes-error" message={errors.notes} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider text-chocolate">
                  <FiPhone className="h-3.5 w-3.5 text-tangerine stroke-[2.5]" />
                  Business line
                </span>
                <div className="flex flex-wrap gap-2">
                  {BRAND.phones.map((phone, idx) => (
                    <button
                      key={phone.display}
                      type="button"
                      aria-label={`Send order to ${phone.display}`}
                      aria-pressed={phoneIndex === idx}
                      onClick={() => setPhoneIndex(idx)}
                      className={`min-h-10 px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer ${
                        phoneIndex === idx ? 'bg-tangerine text-white' : 'bg-[#F6F4F2] text-chocolate'
                      }`}
                    >
                      {phone.display}
                    </button>
                  ))}
                </div>
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex flex-col gap-2 rounded-xl border px-4 py-3 text-xs font-bold leading-relaxed ${
                    statusIsError
                      ? 'border-tangerine/30 bg-tangerine/10 text-tangerine'
                      : 'border-leaf/25 bg-leaf/10 text-leaf'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {statusIsError ? (
                      <FiX className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5]" />
                    ) : (
                      <FiCheck className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5]" />
                    )}
                    <span>{status}</span>
                  </div>
                  {popupBlockedUrl && (
                    <a
                      href={popupBlockedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 rounded-full bg-chocolate px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-tangerine transition-colors"
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" />
                      Open WhatsApp Chat
                    </a>
                  )}
                </div>
              )}

              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={isSending}
                  aria-label="Send order on WhatsApp and save order summary image"
                  className="w-full inline-flex items-center justify-center gap-2 bg-chocolate hover:bg-tangerine disabled:opacity-60 text-white font-sans font-bold text-sm py-3 px-6 rounded-full transition-colors cursor-pointer"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  {isSending ? 'OPENING WHATSAPP...' : 'SEND ORDER ON WHATSAPP'}
                </button>

                <button
                  type="button"
                  onClick={() => handleSend({ useWeb: true })}
                  disabled={isSending}
                  className="hidden sm:inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-chocolate/15 bg-cream/70 hover:bg-cream py-2 px-4 font-sans font-bold text-xs text-chocolate transition-colors cursor-pointer"
                >
                  <FiExternalLink className="w-3.5 h-3.5 text-tangerine" />
                  Using WhatsApp Web? Open directly in browser
                </button>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isSending}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#F6F4F2] hover:bg-cream text-chocolate font-sans font-bold text-xs py-2.5 px-3 rounded-full transition-colors cursor-pointer"
                  >
                    <FiDownload className="w-3.5 h-3.5" />
                    IMAGE
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#F6F4F2] hover:bg-cream text-chocolate font-sans font-bold text-xs py-2.5 px-3 rounded-full transition-colors cursor-pointer"
                  >
                    <FiClipboard className="w-3.5 h-3.5" />
                    COPY IMAGE
                  </button>
                  <a
                    href={BRAND.links.whatsappBusiness}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open official WhatsApp link"
                    className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 bg-[#F6F4F2] hover:bg-cream text-chocolate font-sans font-bold text-xs py-2.5 px-3 rounded-full transition-colors"
                  >
                    <FiExternalLink className="w-3.5 h-3.5" />
                    OFFICIAL
                  </a>
                </div>
              </div>
            </div>
          </CardSurface>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
