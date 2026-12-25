import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BeeLogo } from './BeeLogo';
import { Button } from './Button';
import { navLinks } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { siteConfig } from '../config/siteConfig';

const sectionIds = navLinks.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-b border-[#E2B144]/16 bg-[#020202]/92 py-3.5 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent py-5 md:py-6'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="relative z-50 inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#E2B144]"
          aria-label="BEE Studio — Home"
        >
          <BeeLogo />
        </a>

        {/* Center: Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors duration-250 ${
                      isActive ? 'text-[#F4F1E8]' : 'text-[#A6A298] hover:text-[#F4F1E8]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navActiveIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E2B144]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: CTA + Mobile menu toggle */}
        <div className="flex items-center gap-4">
          <Button
            href="#contact"
            variant="secondary"
            className="hidden px-5 py-2.5 text-[0.68rem] sm:inline-flex"
          >
            Let&apos;s Talk
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="relative z-50 inline-flex h-10 w-10 items-center justify-center border border-[#F4F1E8]/18 bg-[#0B0B09]/70 text-[#F4F1E8] transition-colors hover:border-[#E2B144] hover:text-[#E2B144] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#020202] px-6 pt-28 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation links">
              <ul className="divide-y divide-[#F4F1E8]/10 border-y border-[#F4F1E8]/10">
                {navLinks.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.045, duration: 0.35 }}
                    >
                      <a
                        href={item.href}
                        onClick={handleLinkClick}
                        className="flex items-center justify-between py-5"
                      >
                        <span
                          className={`font-[var(--font-display)] text-2xl font-medium uppercase tracking-tight ${
                            isActive ? 'text-[#E2B144]' : 'text-[#F4F1E8]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-[var(--font-display)] text-xs tracking-[0.2em] text-[#A6A298]">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-6">
              <Button
                href="#contact"
                variant="primary"
                className="w-full"
                onClick={handleLinkClick}
              >
                Let&apos;s Talk
              </Button>
              <div className="flex items-center justify-between text-xs text-[#A6A298]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1F9A54]" />
                  {siteConfig.contact.coverage}
                </span>
                <span className="text-[#E2B144]">KSA · UAE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
