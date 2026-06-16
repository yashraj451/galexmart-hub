import React from 'react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';

export default function LegalSection({ id, titleKey, items, lastUpdated }) {
  const { t, lang } = useLanguage();

  return (
    <section id={id} className="py-20 md:py-24 border-t border-line">
      <div className="container-hub">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
          <div>
            <ScrollReveal>
              <p className="eyebrow mb-4">{t('legal.eyebrow')}</p>
              <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink">
                {t(`legal.${titleKey}`)}
              </h2>
              <p className="mt-4 text-[13.5px] text-steel">{t('legal.lastUpdated')}: {lastUpdated}</p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-steel max-w-[360px]">
                {t('legal.intro')}
              </p>
            </ScrollReveal>
          </div>

          <div className="space-y-8">
            {items.map((item, i) => (
              <ScrollReveal key={item.title.en} delay={Math.min(i * 0.03, 0.3)}>
                <h3 className="font-display font-semibold text-[16px] text-ink">{item.title[lang]}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-steel max-w-[640px]">{item.body[lang]}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
