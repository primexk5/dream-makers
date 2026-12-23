import { buildQuickOrderMessage } from '../utils/order';

export const BRAND = {
  name: 'Dreammakers Villa Cakes & Events',
  shortName: 'DreammakersVilla',
  displayTitle: 'DREAMMAKERS VILLA',
  domainMark: 'DREAMMAKERS',
  subtitle: 'Cakes & Events',
  tagline: 'Crafted fresh, made to celebrate.',
  announcement: 'Fresh cakes, pastries & party trays daily — order on WhatsApp for pickup in Jos',
  overview:
    'A multi-service creative enterprise specialising in cake artistry, confectionery, culinary production, event services and professional skills development.',
  about:
    'Dreammakers Villa Cakes & Events is a creative culinary and event brand dedicated to crafting memorable experiences through exquisite cakes, bespoke catering, event management, and professional training. Established with a passion for excellence and a deep sense of purpose, the company operates as a one-stop hub for celebrations, offering both product and service lines that combine creativity, precision, and elegance.',
  vision:
    'To be a globally recognized culinary and event brand distinguished for excellence, innovation, and life-changing impact — transforming celebrations and lives through creativity, mentorship, and world-class service delivery.',
  mission:
    'To deliver exceptional products and services that inspire joy, empower individuals through mentorship, and create memorable experiences that exceed expectations.',
  heroSubline:
    'Combining craftsmanship, creativity and attention to detail to turn every celebration into a lasting memory.',
  locationShort: 'Kalwa Shopping Complex, Jos',
  addressLines: [
    '88 Yakubu Gowon Way,',
    'Kalwa Shopping Complex,',
    'Off Zarmaganda Junction, Jos, Plateau State.',
  ],
  email: 'dreammakersvilla74@gmail.com',
  phones: [
    { display: '0803 321 0558', tel: '+2348033210558', international: '2348033210558', label: 'Primary WhatsApp & Orders' },
    { display: '0903 597 9945', tel: '+2349035979945', international: '2349035979945', label: 'Calls & Bookings' },
  ],
  links: {
    whatsappBusiness: 'https://wa.me/message/T4FI4W3W66GWF1',
    whatsappQr: 'https://wa.me/qr/5W5BNHY4P6SJI1',
    instagram: 'https://www.instagram.com/dmv_cakes74?lqvp=MWNtejZsc3ZieW5jaQ==',
    instagramHandle: '@dmv_cakes74',
    facebookMain: 'https://www.facebook.com/share/1HoS3VrQfa/',
    facebookAlt: 'https://www.facebook.com/share/1CnDo951ZJ/',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'foods', label: 'Foods' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'events', label: 'Events' },
  { id: 'training', label: 'Training' },
  { id: 'alumni', label: 'Alumni' },
  { id: 'contact', label: 'Contact' },
];

export function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return Boolean(
    navigator.userAgentData?.mobile ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  );
}

export function buildWhatsAppUrl(
  message = buildQuickOrderMessage(),
  phoneIndex = 0
) {
  const phone = BRAND.phones[phoneIndex] || BRAND.phones[0];
  const encodedText = encodeURIComponent(message);

  if (isMobileDevice()) {
    return `https://api.whatsapp.com/send?phone=${phone.international}&text=${encodedText}`;
  }

  return `https://wa.me/${phone.international}?text=${encodedText}`;
}

export function buildWhatsAppWebUrl(
  message = buildQuickOrderMessage(),
  phoneIndex = 0
) {
  const phone = BRAND.phones[phoneIndex] || BRAND.phones[0];
  const encodedText = encodeURIComponent(message);
  return `https://web.whatsapp.com/send?phone=${phone.international}&text=${encodedText}`;
}
