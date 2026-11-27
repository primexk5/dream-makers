import { ScrollReveal } from '../components/atoms';
import { ContactSection } from '../components/organisms';

export function ContactPage({ onOpenOrderModal }) {
  return (
    <div className="bg-white">
      <ScrollReveal>
        <ContactSection onOpenOrderModal={onOpenOrderModal} />
      </ScrollReveal>
    </div>
  );
}
