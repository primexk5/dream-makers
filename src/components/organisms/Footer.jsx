import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { Logo } from '../atoms';
import { CopyButton } from '../molecules';
import { BRAND, NAV_ITEMS } from '../../tokens/brand';

const POLICY_LINKS = [
  { label: 'Privacy Policy', id: 'privacy' },
  { label: 'Refund Policy', id: 'refunds' },
  { label: 'Terms & Conditions', id: 'terms' },
  { label: 'Payments', id: 'payments' },
];

export function Footer({ onNavigate, onOpenCookieSettings }) {
  return (
    <footer className="w-full bg-chocolate text-cream">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-24 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <Logo variant="mono-cream" size="md" />
              <div>
                <p className="font-display text-lg text-sunshine uppercase tracking-tight">
                  {BRAND.displayTitle}
                </p>
                <p className="font-sans font-semibold text-xs text-cream/75">
                  {BRAND.subtitle} • {BRAND.locationShort}
                </p>
              </div>
            </div>
            <p className="font-sans font-semibold text-sm text-cream/75 max-w-sm leading-relaxed">
              {BRAND.overview}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <p className="font-sans font-bold text-xs uppercase tracking-wider text-sunshine">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="font-sans font-semibold text-sm text-cream/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <p className="font-sans font-bold text-xs uppercase tracking-wider text-sunshine">
              Connect &amp; Visit
            </p>
            <div className="font-sans font-semibold text-sm text-cream/80 leading-relaxed">
              {BRAND.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
              {BRAND.phones.map((phone) => (
                <span key={phone.display} className="inline-flex items-center gap-1.5">
                  <a
                    href={`tel:${phone.tel}`}
                    className="font-sans font-bold text-sm text-sunshine hover:underline"
                  >
                    {phone.display}
                  </a>
                  <CopyButton
                    value={phone.display}
                    label={`Copy phone number ${phone.display}`}
                    tone="dark"
                  />
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${BRAND.email}`}
                className="font-sans font-semibold text-xs text-cream/80 hover:text-sunshine transition-colors"
              >
                {BRAND.email}
              </a>
              <CopyButton
                value={BRAND.email}
                label={`Copy email ${BRAND.email}`}
                tone="dark"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold text-cream/80">
              <a
                href={BRAND.links.whatsappBusiness}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Business"
                className="inline-flex items-center gap-1.5 hover:text-sunshine"
              >
                <FaWhatsapp className="text-sunshine" />
                WhatsApp Business
              </a>
              <span>•</span>
              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BRAND.links.instagramHandle}`}
                className="inline-flex items-center gap-1.5 hover:text-sunshine"
              >
                <FaInstagram className="text-sunshine" />
                {BRAND.links.instagramHandle}
              </a>
              <span>•</span>
              <a
                href={BRAND.links.facebookMain}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center gap-1.5 hover:text-sunshine"
              >
                <FaFacebookF className="text-sunshine" />
                Facebook
              </a>
              <span>•</span>
              <a
                href={BRAND.links.facebookAlt}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Second Facebook page"
                className="inline-flex items-center gap-1.5 hover:text-sunshine"
              >
                <FaFacebookF className="text-sunshine" />
                Page 2
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/15 mt-10 pt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-cream/85">
          {POLICY_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate('policies', link.id)}
              className="underline underline-offset-4 hover:text-sunshine cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="border-t border-cream/15 mt-4 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-cream/60">
          <p>© {new Date().getFullYear()} {BRAND.name}. Crafted fresh, made to celebrate.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="font-bold text-cream/90 underline underline-offset-4 hover:text-sunshine cursor-pointer"
            >
              Privacy &amp; Cookies
            </button>
            <span aria-hidden="true">•</span>
            <p>Kalwa Shopping Mall, Jos</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
