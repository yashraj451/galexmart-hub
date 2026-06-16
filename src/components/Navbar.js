import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Languages } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const linkKeys = [
  { href: '#about', key: 'about' },
  { href: '#platforms', key: 'platforms' },
  { href: '#partners', key: 'partners' },
  { href: '#faq', key: 'faq' },
  { href: '#contact', key: 'contact' },
];

function LangToggle({ className = '' }) {
  const { lang, toggle } = useLanguage();
  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink ${className}`}
      aria-label="Toggle language"
    >
      <Languages className="h-[15px] w-[15px]" strokeWidth={1.75} />
      <span className={lang === 'en' ? 'text-ink' : 'text-steel/50'}>EN</span>
      <span className="text-steel/30">/</span>
      <span className={lang === 'hi' ? 'text-ink' : 'text-steel/50'}>हिं</span>
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md border-b border-line shadow-[0_1px_0_rgba(14,21,37,0.02)]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-hub flex items-center justify-between h-16 md:h-[72px]">
        <a href="#top" className="flex items-center" aria-label="Galexmart Hub home">
          <Logo />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {linkKeys.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-steel-dark hover:text-ink transition-colors"
            >
              {t(`nav.${l.key}`)}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LangToggle />
          <a
            href="https://www.galexmart.in"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-ink text-white text-sm font-semibold px-5 py-2.5 transition-all hover:bg-brand hover:shadow-[0_10px_24px_-8px_rgba(255,62,141,0.55)]"
          >
            {t('nav.openApp')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <LangToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-line text-ink"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-b border-line"
          >
            <div className="container-hub py-4 flex flex-col gap-1">
              {linkKeys.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-[15px] font-medium text-steel-dark hover:text-ink"
                >
                  {t(`nav.${l.key}`)}
                </a>
              ))}
              <a
                href="https://www.galexmart.in"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-white text-sm font-semibold px-5 py-3"
              >
                {t('nav.openApp')}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
