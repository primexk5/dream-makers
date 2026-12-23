import { FiCheck, FiCreditCard, FiFileText, FiMail, FiPhone, FiRefreshCw, FiShield } from 'react-icons/fi';
import { motion } from 'motion/react';
import { Heading, Text } from '../components/atoms';
import { CopyButton } from '../components/molecules';
import { POLICY_SECTIONS } from '../data/policies';
import { BRAND } from '../tokens/brand';
import { EASE, fadeUp, stagger, viewportOnce } from '../animation';

const ICONS = {
  privacy: FiShield,
  refunds: FiRefreshCw,
  terms: FiFileText,
  payments: FiCreditCard,
};

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function PolicyPage() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <Text variant="eyebrow">Policies</Text>
          <Heading as="h1" size="h1" className="mt-3">
            Clear terms, sweet surprises
          </Heading>
          <Text variant="lead" className="mt-4">
            Plain-language policies for orders, payments, refunds and the details you share with us.
          </Text>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-10">
          <nav
            aria-label="Policy sections"
            className="flex flex-row gap-2 overflow-x-auto pb-2 no-scrollbar lg:sticky lg:top-36 lg:z-10 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0"
          >
            {POLICY_SECTIONS.map((section) => {
              const Icon = ICONS[section.id];
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-chocolate/15 bg-cream px-4 py-2.5 font-sans text-xs font-bold text-chocolate hover:border-tangerine hover:text-tangerine cursor-pointer lg:w-full lg:justify-start lg:rounded-xl"
                >
                  <Icon className="h-4 w-4 shrink-0 text-tangerine" />
                  {section.title}
                </button>
              );
            })}
          </nav>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={stagger}
            className="grid gap-5"
          >
            {POLICY_SECTIONS.map((section) => {
              const Icon = ICONS[section.id];
              return (
                <motion.article
                  key={section.id}
                  id={section.id}
                  variants={fadeUp}
                  className="scroll-mt-36 rounded-2xl border border-chocolate/10 bg-surface p-6 soft-shadow sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sunshine/30 text-chocolate">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-tangerine">
                        Dreammakers Villa
                      </p>
                      <Heading as="h2" size="h3" uppercase={false} className="mt-1">
                        {section.title}
                      </Heading>
                      <Text variant="body" className="mt-2">
                        {section.summary}
                      </Text>
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-3">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-tangerine stroke-[2.5]" />
                        <span className="font-sans text-sm font-semibold leading-relaxed text-chocolate/90">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-8 rounded-2xl border border-chocolate/10 bg-cream p-6 soft-shadow sm:p-8"
        >
          <Heading as="h2" size="h4" uppercase={false}>
            Questions about an order or policy?
          </Heading>
          <Text variant="body" className="mt-2">
            We are happy to clarify anything before you place an order.
          </Text>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 bg-white px-4 py-2.5 font-sans text-xs font-bold text-chocolate hover:border-tangerine hover:text-tangerine"
              >
                <FiMail className="h-4 w-4" />
                {BRAND.email}
              </a>
              <CopyButton
                value={BRAND.email}
                label={`Copy email ${BRAND.email}`}
              />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <a
                href={`tel:${BRAND.phones[0].tel}`}
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 bg-white px-4 py-2.5 font-sans text-xs font-bold text-chocolate hover:border-tangerine hover:text-tangerine"
              >
                <FiPhone className="h-4 w-4" />
                {BRAND.phones[0].display}
              </a>
              <CopyButton
                value={BRAND.phones[0].display}
                label={`Copy phone number ${BRAND.phones[0].display}`}
              />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
