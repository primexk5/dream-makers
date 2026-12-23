import { FiExternalLink, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaQrcode, FaWhatsapp } from 'react-icons/fa6';
import { motion } from 'motion/react';
import { Logo } from '../atoms';
import { CopyButton } from '../molecules';
import { BRAND, buildWhatsAppUrl } from '../../tokens/brand';
import { buildQuickOrderMessage } from '../../utils/order';
import { viewportOnce } from '../../animation';

export function ContactSection({ onOpenOrderModal }) {
  const mapQuery = encodeURIComponent(
    'Kalwa Shopping Complex, Yakubu Gowon Way, Jos 930103, Plateau, Nigeria'
  );
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}&destination_place_id=0x105374eda5ee87cd:0xfca8f14724dee17d`;

  return (
    <section className="w-full bg-cream py-14 sm:py-20">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white rounded-3xl p-5 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center"
        >
            <div className="md:col-span-5 flex flex-col items-center justify-center bg-cream/60 rounded-2xl p-4 sm:p-5 gap-3">
            <Logo variant="full" />
            <p className="font-sans font-semibold text-xs text-chocolate/75 text-center max-w-xs leading-relaxed">
              {BRAND.overview}
            </p>
          </div>

          <div className="md:col-span-7 flex flex-col gap-6">
            <div>
              <p className="font-sans font-bold text-xs uppercase tracking-widest text-tangerine mb-1">
                {BRAND.name}
              </p>
              <h2 className="font-display text-[1.35rem] sm:text-3xl text-chocolate tracking-tight">
                Order, Book an Event or Enroll
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <p className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase tracking-wider text-chocolate/70">
                  <FiPhone className="w-3.5 h-3.5 text-tangerine" />
                  Call or WhatsApp
                </p>
                {BRAND.phones.map((phone, idx) => (
                  <div key={phone.display} className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${phone.tel}`}
                      className="font-sans font-bold text-base sm:text-lg text-chocolate hover:text-tangerine transition-colors"
                    >
                      {phone.display}
                    </a>
                    <CopyButton
                      value={phone.display}
                      label={`Copy phone number ${phone.display}`}
                    />
                    <a
                      href={buildWhatsAppUrl(buildQuickOrderMessage(), idx)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-leaf hover:underline inline-flex items-center gap-1"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" />
                      Chat
                    </a>
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm text-chocolate/80 hover:text-tangerine transition-colors"
                  >
                    <FiMail className="w-3.5 h-3.5 text-tangerine" />
                    {BRAND.email}
                  </a>
                  <CopyButton
                    value={BRAND.email}
                    label={`Copy email ${BRAND.email}`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase tracking-wider text-chocolate/70">
                  <FiMapPin className="w-3.5 h-3.5 text-tangerine" />
                  Visit Us
                </p>
                <div className="font-sans font-semibold text-sm text-chocolate/80 leading-relaxed">
                  {BRAND.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Official WhatsApp & Social Channels */}
            <div className="grid grid-cols-2 items-stretch gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onOpenOrderModal()}
                className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 bg-tangerine hover:bg-chocolate text-white font-sans font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors cursor-pointer sm:col-span-1"
              >
                <FaWhatsapp className="w-4 h-4 shrink-0" />
                Order on WhatsApp
              </button>

              <a
                href={BRAND.links.whatsappBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-[#F7F5F3] hover:bg-sunshine text-chocolate font-sans font-bold text-[11px] sm:text-xs px-3 py-2.5 rounded-full transition-colors sm:w-auto sm:px-4"
              >
                <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">WhatsApp Direct</span>
              </a>

              <a
                href={BRAND.links.whatsappQr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-[#F7F5F3] hover:bg-sunshine text-chocolate font-sans font-bold text-[11px] sm:text-xs px-3 py-2.5 rounded-full transition-colors sm:w-auto sm:px-4"
              >
                <FaQrcode className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Add Contact</span>
              </a>

              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-[#F7F5F3] hover:bg-blush text-chocolate font-sans font-bold text-[11px] sm:text-xs px-3 py-2.5 rounded-full transition-colors sm:w-auto sm:px-4"
              >
                <FaInstagram className="w-3.5 h-3.5 shrink-0 text-tangerine" />
                <span className="truncate">{BRAND.links.instagramHandle}</span>
              </a>

              <a
                href={BRAND.links.facebookMain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-[#F7F5F3] hover:bg-sky text-chocolate font-sans font-bold text-[11px] sm:text-xs px-3 py-2.5 rounded-full transition-colors sm:w-auto sm:px-4"
              >
                <FaFacebookF className="w-3.5 h-3.5 shrink-0 text-grape" />
                <span className="truncate">Facebook</span>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-6 grid gap-5 rounded-3xl bg-white p-5 sm:mt-8 sm:gap-6 sm:p-8 lg:grid-cols-[0.85fr_1.6fr] lg:items-stretch"
        >
          <div className="flex flex-col justify-center gap-3 lg:pr-4">
            <p className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-widest text-tangerine">
              <FiMapPin className="h-3.5 w-3.5" />
              Find Us
            </p>
            <h2 className="font-display text-[1.35rem] tracking-tight text-chocolate sm:text-3xl">
              Visit us at Kalwa Shopping Complex
            </h2>
            <div className="font-sans text-sm font-semibold leading-relaxed text-chocolate/75">
              {BRAND.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="font-sans text-xs font-semibold leading-relaxed text-chocolate/60">
              Pickup orders are prepared fresh in Jos. Message us on WhatsApp before you visit.
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-chocolate px-5 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-tangerine sm:w-fit"
            >
              Get Directions
              <FiExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="h-72 overflow-hidden rounded-2xl border border-chocolate/10 bg-cream sm:h-80 lg:h-auto lg:min-h-[320px]">
            <iframe
              title="Google Map showing Dreammakers Villa at Kalwa Shopping Complex, Jos"
              src={mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
