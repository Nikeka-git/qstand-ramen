import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { Lang } from '../data/menu';
import type { SiteContent } from '../data/content';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  content: SiteContent['nav'];
  onOpenReserve: () => void;
  notedCount: number;
}

const LANGS: Lang[] = ['tr', 'en', 'ru'];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  content,
  onOpenReserve,
  notedCount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { href: '#story', label: content.story },
    { href: '#menu', label: content.menu },
    { href: '#cafe', label: content.cafe },
    { href: '#visit', label: content.visit },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0C0B]/88 backdrop-blur-xl border-b border-[#C6A477]/15 py-3.5'
            : 'bg-gradient-to-b from-[#0D0C0B]/75 via-[#0D0C0B]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="focus:outline-none" aria-label="Q Stand Home">
            <BrandLogo compact={scrolled} />
          </a>

          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-medium tracking-[0.18em] uppercase text-[#F5F0E8]/80 transition-colors hover:text-[#C6A477]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Switcher */}
            <div
              className="hidden sm:flex items-center rounded-full border border-[#F5F0E8]/15 bg-[#161412]/70 p-0.5 backdrop-blur-md"
              role="group"
              aria-label="Language switcher"
            >
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-[#F5F0E8] text-[#0D0C0B]'
                      : 'text-[#A89F94] hover:text-[#F5F0E8]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenReserve}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C84B31] px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#F5F0E8] transition-all hover:bg-[#DF5A3E] active:scale-[0.98] cursor-pointer"
            >
              <span>{content.reserve}</span>
              {notedCount > 0 && (
                <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F5F0E8] px-1 text-[10px] font-bold text-[#0D0C0B]">
                  {notedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E8]/20 bg-[#161412]/70 text-[#F5F0E8] backdrop-blur-md cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0D0C0B] px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E8]/20 text-[#F5F0E8] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  className="font-editorial text-4xl font-light text-[#F5F0E8] transition-colors hover:text-[#C6A477]"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-5 border-t border-[#F5F0E8]/12 pt-6">
              <div className="flex items-center gap-2">
                {LANGS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                      lang === code
                        ? 'border-[#F5F0E8] bg-[#F5F0E8] text-[#0D0C0B]'
                        : 'border-[#F5F0E8]/20 text-[#A89F94]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="w-full rounded-full bg-[#C84B31] py-3.5 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#F5F0E8] cursor-pointer"
              >
                {content.reserve}
                {notedCount > 0 ? ` (${notedCount})` : ''}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
