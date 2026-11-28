import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  AnnouncementBar,
  CookieConsentCard,
  Footer,
  Navbar,
  StickyWhatsAppButton,
  WhatsAppOrderModal,
} from '../organisms';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-tangerine"
      aria-hidden="true"
    />
  );
}

export function PageTemplate({
  currentPage,
  onNavigate,
  orderModalState,
  onOpenOrderModal,
  onCloseOrderModal,
  children,
}) {
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-chocolate">
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar
        currentPage={currentPage}
        onNavigate={onNavigate}
        onOpenOrderModal={onOpenOrderModal}
      />

      <main className="flex-1">{children}</main>

      <Footer
        onNavigate={onNavigate}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
      />
      <StickyWhatsAppButton onClick={() => onOpenOrderModal()} />

      <CookieConsentCard
        isOpen={cookieSettingsOpen}
        onClose={() => setCookieSettingsOpen(false)}
      />

      <WhatsAppOrderModal
        isOpen={orderModalState.isOpen}
        initialItem={orderModalState.item}
        onClose={onCloseOrderModal}
      />
    </div>
  );
}
