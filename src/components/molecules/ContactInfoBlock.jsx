import { FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { Button, Heading, Text } from '../atoms';
import { CopyButton } from './CopyButton';
import { BRAND, buildWhatsAppUrl } from '../../tokens/brand';
import { buildQuickOrderMessage } from '../../utils/order';

export function ContactInfoBlock({ onOpenOrderModal }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Heading as="h3" size="h4" className="flex items-center gap-2">
          <FiPhone className="w-4 h-4 text-tangerine stroke-[2.5]" />
          CALL OR WHATSAPP
        </Heading>
        <div className="flex flex-col gap-1.5">
          {BRAND.phones.map((phone, index) => (
            <div key={phone.display} className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${phone.tel}`}
                className="font-display text-xl sm:text-2xl text-chocolate hover:text-tangerine transition-colors"
              >
                {phone.display}
              </a>
              <CopyButton
                value={phone.display}
                label={`Copy phone number ${phone.display}`}
              />
              <a
                href={buildWhatsAppUrl(buildQuickOrderMessage(), index)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-leaf hover:underline"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
                Chat
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Heading as="h3" size="h4" className="flex items-center gap-2">
          <FiMapPin className="w-4 h-4 text-tangerine stroke-[2.5]" />
          VISIT US
        </Heading>
        <div className="flex flex-col">
          {BRAND.addressLines.map((line) => (
            <Text key={line} variant="strong" className="text-chocolate">
              {line}
            </Text>
          ))}
        </div>
      </div>

      <div className="pt-1 flex flex-wrap gap-3">
        {onOpenOrderModal ? (
          <Button variant="primary" size="lg" onClick={() => onOpenOrderModal()}>
            ORDER NOW
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            href={buildWhatsAppUrl(buildQuickOrderMessage())}
            target="_blank"
          >
            ORDER NOW
          </Button>
        )}
      </div>
    </div>
  );
}

