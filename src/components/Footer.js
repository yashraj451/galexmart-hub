import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { platforms } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const exploreLinks = [
  { href: '#about', key: 'about' },
  { href: '#platforms', key: 'platforms' },
  { href: '#partners', key: 'becomePartner' },
  { href: '#faq', key: 'faq' },
  { href: '#contact', key: 'contact' },
];

const legalLinks = [
  { href: '#terms', key: 'termsTitle' },
  { href: '#privacy', key: 'privacyTitle' },
];

export default function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-ink text-white">
      <div className="container-hub py-16 md:py-20">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <Logo dark />
            <p className="mt-5 text-[14px] leading-relaxed text-white/55 max-w-[320px]">
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5">{t('footer.platforms')}</h4>
            <ul className="space-y-3">
              {platforms.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] text-white/70 hover:text-white transition-colors"
                  >
                    {p.name[lang]}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5">{t('footer.explore')}</h4>
            <ul className="space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] text-white/70 hover:text-white transition-colors">
                    {l.key === 'becomePartner' ? t('footer.becomePartner') : t(`nav.${l.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5">{t('footer.legal')}</h4>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] text-white/70 hover:text-white transition-colors">
                    {t(`legal.${l.key}`)}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3 mt-8">{t('footer.contact')}</h4>
            <a href="mailto:support@galexmart.in" className="text-[14px] text-white/70 hover:text-white transition-colors">
              support@galexmart.in
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-white/40">
            &copy; {new Date().getFullYear()} Galexmart. {t('footer.rights')}
          </p>
          <p className="font-mono text-[11px] tracking-[0.2em] text-white/30 uppercase">
            {t('footer.madeIn')} · v1.0.0
          </p>
        </div>
      </div>
    </footer>
  );
}
