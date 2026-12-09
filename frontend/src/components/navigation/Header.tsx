import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { Wordmark } from '../ui/Wordmark';

interface HeaderProps {
  activeSection: string;
  onOpenSearch: () => void;
  onOpenWorkspace: () => void;
}

const PRIMARY_NAV = [
  { id: 'about', label: 'About' },
  { id: 'approach', label: 'Approach' },
  { id: 'practice-areas', label: 'Practice Areas' },
  { id: 'industries', label: 'Industries' },
];

const RESOURCE_NAV = [
  { id: 'framework', label: 'Assurance Framework' },
  { id: 'lifecycle', label: 'Business Lifecycle' },
  { id: 'compliance', label: 'Compliance Calendar' },
  { id: 'tax-estimator', label: 'FY 2026–27 Tax Estimator' },
  { id: 'partners', label: 'Professional Leadership' },
  { id: 'insights', label: 'Insights & Knowledge' },
  { id: 'faqs', label: 'Frequently Asked Questions' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onOpenSearch,
  onOpenWorkspace,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setResourcesOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [onOpenSearch]);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    setResourcesOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isResourceActive = RESOURCE_NAV.some((item) => item.id === activeSection);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ease-editorial ${
        scrolled
          ? 'bg-[#F7F7F5]/92 backdrop-blur-md border-b border-[#E2E4E9]'
          : 'bg-[#F7F7F5]/75 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      {/* GPU-composited hairline scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#9E7E43] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <motion.a
          href="#top"
          aria-label="Aurelia & Co. Chartered Accountants Home"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="focus-visible:outline-2 focus-visible:outline-[#9E7E43] shrink-0 group flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="hidden sm:inline-block w-1.5 h-6 bg-[#9E7E43] transition-transform duration-300 ease-editorial group-hover:scale-y-75"
          />
          <Wordmark />
        </motion.a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className={`group relative text-[13.5px] font-medium transition-colors py-1 ${
                  isActive ? 'text-[#090D16]' : 'text-[#525866] hover:text-[#090D16]'
                }`}
              >
                {item.label}
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#9E7E43]/45 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-editorial"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#9E7E43]"
                  />
                )}
              </a>
            );
          })}

          {/* Practice & Resources Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={resourcesOpen}
              onClick={() => setResourcesOpen((prev) => !prev)}
              className={`group relative inline-flex items-center gap-1.5 text-[13.5px] font-medium transition-colors py-1 ${
                isResourceActive || resourcesOpen
                  ? 'text-[#090D16]'
                  : 'text-[#525866] hover:text-[#090D16]'
              }`}
            >
              <span>Practice &amp; Insights</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
              {isResourceActive && (
                <motion.span
                  layoutId="nav-active-dot"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#9E7E43]"
                />
              )}
            </button>

            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, clipPath: 'inset(0 0 15% 0)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0, y: 4, clipPath: 'inset(0 0 15% 0)' }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#E2E4E9] shadow-xl py-2 z-50"
                >
                  <div className="px-4 py-1.5 border-b border-[#E2E4E9] mb-1">
                    <span className="font-mono-tech text-[10px] text-[#9E7E43]">
                      GOVERNANCE &amp; TOOLS
                    </span>
                  </div>
                  {RESOURCE_NAV.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                      className={`flex items-center justify-between px-4 py-2 text-[13px] transition-colors ${
                        activeSection === item.id
                          ? 'bg-[#F7F7F5] text-[#090D16] font-medium border-l-2 border-[#9E7E43]'
                          : 'text-[#525866] hover:text-[#090D16] hover:bg-[#F7F7F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${
                          activeSection === item.id ? 'bg-[#9E7E43]' : 'bg-transparent'
                        }`}
                      />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('contact');
            }}
            className={`group relative text-[13.5px] font-medium transition-colors py-1 ${
              activeSection === 'contact' ? 'text-[#090D16]' : 'text-[#525866] hover:text-[#090D16]'
            }`}
          >
            Contact
            {!activeSection || activeSection !== 'contact' ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#9E7E43]/45 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-editorial"
              />
            ) : (
              <motion.span
                layoutId="nav-active-dot"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#9E7E43]"
              />
            )}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search"
            className="inline-flex items-center gap-2 px-3 py-2 text-[12.5px] text-[#525866] hover:text-[#090D16] border border-[#E2E4E9] hover:border-[#9E7E43] bg-white/80 hover:bg-white transition-all"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline font-mono-tech text-[10px] text-[#525866]/80 border border-[#E2E4E9] px-1.5 py-0.5 bg-[#F7F7F5]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenWorkspace}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-[12.5px] font-medium bg-[#090D16] text-white hover:bg-[#192134] transition-colors group"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#9E7E43] transition-transform duration-300 group-hover:scale-110" />
            <span>Client Workspace</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 border border-[#E2E4E9] bg-white text-[#090D16]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#F7F7F5] border-t border-[#E2E4E9] overflow-y-auto max-h-[80vh]"
          >
            <nav aria-label="Mobile Navigation" className="px-5 py-4 flex flex-col gap-1">
              {[...PRIMARY_NAV, ...RESOURCE_NAV, { id: 'contact', label: 'Contact Aurelia & Co.' }].map(
                (item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx * 0.025, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className={`px-3 py-2.5 text-[14px] font-medium border-l-2 transition-colors ${
                      activeSection === item.id
                        ? 'border-[#9E7E43] text-[#090D16] bg-white'
                        : 'border-transparent text-[#525866] hover:text-[#090D16]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
