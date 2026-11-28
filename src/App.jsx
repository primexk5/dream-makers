import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { EASE } from './animation';
import { PageTemplate } from './components/templates';
import { AlumniPage, CatalogPage, ContactPage, HomePage, PolicyPage } from './pages';
import { CATALOG_PAGE_CONFIG } from './data/pages';
import { NAV_ITEMS } from './tokens/brand';

const VALID_PAGES = new Set([...NAV_ITEMS.map((item) => item.id), 'policies']);

function readPageFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(readPageFromHash);
  const [orderModalState, setOrderModalState] = useState({ isOpen: false, item: null });

  useEffect(() => {
    const onHashChange = () => setCurrentPage(readPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId, sectionId) => {
    const nextPage = VALID_PAGES.has(pageId) ? pageId : 'home';
    setCurrentPage(nextPage);
    window.location.hash = nextPage === 'home' ? '' : nextPage;

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenOrderModal = (item = null) => {
    setOrderModalState({ isOpen: true, item });
  };

  const handleCloseOrderModal = () => {
    setOrderModalState({ isOpen: false, item: null });
  };

  const renderPage = () => {
    if (currentPage === 'policies') {
      return <PolicyPage />;
    }

    if (currentPage === 'contact') {
      return (
        <ContactPage onOpenOrderModal={handleOpenOrderModal} />
      );
    }

    if (currentPage === 'alumni') {
      return (
        <AlumniPage
          onNavigate={handleNavigate}
          onOpenOrderModal={handleOpenOrderModal}
        />
      );
    }

    const catalogConfig = CATALOG_PAGE_CONFIG[currentPage];
    if (catalogConfig) {
      return (
        <CatalogPage
          config={catalogConfig}
          onOpenOrderModal={handleOpenOrderModal}
        />
      );
    }

    return (
      <HomePage
        onNavigate={handleNavigate}
        onOpenOrderModal={handleOpenOrderModal}
      />
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <PageTemplate
        currentPage={currentPage}
        onNavigate={handleNavigate}
        orderModalState={orderModalState}
        onOpenOrderModal={handleOpenOrderModal}
        onCloseOrderModal={handleCloseOrderModal}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </PageTemplate>
    </MotionConfig>
  );
}
