import { useEffect, useRef, useState } from 'react';
import { FiChevronDown, FiChevronsRight, FiMenu, FiPhone, FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'motion/react';
import { Button, Logo } from '../atoms';
import { CopyButton } from '../molecules';
import { CATALOG_PAGE_CONFIG } from '../../data/pages';
import { BRAND, NAV_ITEMS } from '../../tokens/brand';
import { EASE } from '../../animation';

const DROPDOWN_IDS = new Set(['cakes', 'pastries', 'foods', 'drinks', 'events', 'training']);

function getMenuPreview(pageId) {
  const groups = CATALOG_PAGE_CONFIG[pageId]?.highlights || [];
  return groups.slice(0, 2).map((group) => ({
    title: group.title,
    items: group.items.slice(0, 5),
  }));
}

export function Navbar({ currentPage, onNavigate, onOpenOrderModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!openDropdown) return undefined;
    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setOpenDropdown(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [openDropdown]);

  const handleNav = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-cream/95 backdrop-blur-md border-b border-chocolate/15"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
          <motion.button
            type="button"
            onClick={() => handleNav('home')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-left cursor-pointer group"
            aria-label="Go to DreammakersVilla Home"
          >
            <Logo
              variant="badge"
              size="sm"
              className="shrink-0 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105"
            />
            <span className="flex flex-col items-start">
              <span className="font-display text-[15px] sm:text-2xl uppercase leading-none tracking-tight text-chocolate">
                Dreammakers<span className="text-tangerine">Villa</span>
              </span>
              <span className="hidden sm:block font-sans font-bold text-[9px] uppercase tracking-[0.22em] text-chocolate/60 mt-1.5">
                Cakes · Pastries · Events
              </span>
            </span>
          </motion.button>

          <div className="hidden md:flex items-center gap-4">
            <div className="inline-flex items-center gap-1.5">
              <a
                href={`tel:${BRAND.phones[0].tel}`}
                className="inline-flex items-center gap-2 font-sans font-bold text-xs text-chocolate/70 hover:text-tangerine transition-colors"
              >
                <FiPhone className="w-3.5 h-3.5 text-tangerine stroke-[2.5]" />
                {BRAND.phones[0].display}
              </a>
              <CopyButton
                value={BRAND.phones[0].display}
                label={`Copy phone number ${BRAND.phones[0].display}`}
              />
            </div>
            <span className="w-px h-6 bg-chocolate/15" />
            <Button variant="tangerine" size="sm" onClick={() => onOpenOrderModal()}>
              ORDER NOW
              <FiChevronsRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="tangerine"
              size="sm"
              className="md:hidden px-3 py-2 text-[10px]"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrderModal();
              }}
            >
              ORDER
            </Button>
            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={{ scale: 0.9 }}
              className="shrink-0 p-2 sm:p-2.5 rounded-xl border border-chocolate/15 bg-white text-chocolate hover:bg-sunshine/40 cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.18 }}
                >
                  {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <nav className="hidden lg:flex justify-center pb-3" aria-label="Main navigation">
          <div className="inline-flex items-center gap-1 rounded-full bg-white/60 border border-chocolate/10 p-1.5 soft-shadow">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              const hasDropdown = DROPDOWN_IDS.has(item.id);
              const preview = hasDropdown ? getMenuPreview(item.id) : [];

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="inline-flex items-center gap-0.5">
                    <motion.button
                      type="button"
                      onClick={() => handleNav(item.id)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex items-center rounded-full px-2.5 xl:px-3.5 py-2 font-sans font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                        active
                          ? 'bg-chocolate text-white'
                          : 'text-chocolate/75 hover:bg-cream hover:text-chocolate'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                    {hasDropdown && (
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                        aria-label={`Show ${item.label} menu`}
                        aria-expanded={openDropdown === item.id}
                        className={`p-1 rounded-full cursor-pointer transition-colors ${
                          active ? 'text-white/80 hover:text-white' : 'text-chocolate/45 hover:text-tangerine'
                        }`}
                      >
                        <FiChevronDown
                          className={`w-3 h-3 transition-transform ${openDropdown === item.id ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {hasDropdown && openDropdown === item.id && preview.length > 0 && (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: -10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-30 w-[340px]"
                      >
                        <div className="overflow-hidden bg-white border border-chocolate/15 rounded-2xl soft-shadow">
                          <div className="h-1.5 bg-tangerine" />
                          <div className="p-4">
                            <button
                              type="button"
                              onClick={() => handleNav(item.id)}
                              className="w-full flex items-center justify-between pb-3 mb-3 border-b border-chocolate/10 cursor-pointer"
                            >
                              <span className="font-sans font-bold text-xs uppercase tracking-wider text-chocolate">
                                Explore {item.label}
                              </span>
                              <FiChevronsRight className="w-4 h-4 text-tangerine stroke-[2.5]" />
                            </button>
                            <div className="grid grid-cols-2 gap-4">
                              {preview.map((group) => (
                                <div key={group.title}>
                                  <p className="font-sans font-bold text-[10px] uppercase tracking-wider text-tangerine mb-1.5">
                                    {group.title}
                                  </p>
                                  <div className="flex flex-col">
                                    {group.items.map((label) => (
                                      <motion.button
                                        key={label}
                                        type="button"
                                        whileHover={{ x: 3 }}
                                        onClick={() => {
                                          setOpenDropdown(null);
                                          onOpenOrderModal({ name: label, category: item.id });
                                        }}
                                        className="text-left font-sans font-semibold text-[11px] leading-snug text-chocolate/80 hover:text-tangerine transition-colors py-1 cursor-pointer"
                                      >
                                        {label}
                                      </motion.button>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t-2 border-chocolate/10 bg-cream px-4 sm:px-8 pb-6 pt-3"
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
              className="grid grid-cols-2 gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: { opacity: 1, y: 0 },
                  }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleNav(item.id)}
                  className={`w-full min-h-11 text-left px-3 sm:px-4 py-2.5 rounded-xl font-sans font-bold text-[11px] sm:text-xs uppercase tracking-wide cursor-pointer transition-colors border ${
                    currentPage === item.id
                      ? 'bg-chocolate text-white border-chocolate'
                      : 'bg-white/70 text-chocolate border-transparent hover:border-chocolate/20'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </motion.div>
            <div className="mt-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${BRAND.phones[0].tel}`}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-chocolate/15 bg-white/80 px-4 font-sans font-bold text-xs text-chocolate hover:border-tangerine hover:text-tangerine transition-colors"
                >
                  <FiPhone className="w-3.5 h-3.5 text-tangerine" />
                  Call {BRAND.phones[0].display}
                </a>
                <CopyButton
                  value={BRAND.phones[0].display}
                  label={`Copy phone number ${BRAND.phones[0].display}`}
                />
              </div>
              <Button
                variant="tangerine"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrderModal();
                }}
              >
                ORDER NOW
                <FiChevronsRight className="w-4 h-4 stroke-[2.5]" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
