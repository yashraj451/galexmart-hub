import React from 'react';
import { Network, MapPin, Wallet } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { aboutPoints } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const icons = [Network, MapPin, Wallet];

export default function About() {
  const { t, lang } = useLanguage();

  return (
    <section id="about" className="py-20 md:py-28 border-t border-line">
      <div className="container-hub">
        <ScrollReveal>
          <p className="eyebrow mb-4">{t('about.eyebrow')}</p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <ScrollReveal delay={0.05}>
            <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink max-w-[480px]">
              {t('about.title')}
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-steel max-w-[460px]">
              {t('about.body')}
            </p>
          </ScrollReveal>

          <div className="space-y-8">
            {aboutPoints.map((point, i) => {
              const Icon = icons[i];
              return (
                <ScrollReveal key={point.title.en} delay={0.08 + i * 0.07}>
                  <div className="flex gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ink">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[17px] text-ink">{point.title[lang]}</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-steel">{point.body[lang]}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
