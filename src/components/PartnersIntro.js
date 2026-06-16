import React from 'react';
import { Store, Bike, Wrench, ArrowDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../context/LanguageContext';

const items = [
  { id: 'seller', icon: Store, labelKey: 'sellers', bodyKey: 'sellersBody' },
  { id: 'delivery', icon: Bike, labelKey: 'riders', bodyKey: 'ridersBody' },
  { id: 'services', icon: Wrench, labelKey: 'services', bodyKey: 'servicesBody' },
];

export default function PartnersIntro() {
  const { t } = useLanguage();

  return (
    <section id="partners" className="py-20 md:py-28 border-t border-line">
      <div className="container-hub">
        <ScrollReveal>
          <p className="eyebrow mb-4">{t('partnersIntro.eyebrow')}</p>
          <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink max-w-[560px]">
            {t('partnersIntro.title')}
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-steel max-w-[560px]">
            {t('partnersIntro.body')}
          </p>
        </ScrollReveal>

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.id} delay={i * 0.08}>
                <a
                  href={`#${item.id}`}
                  className="group flex flex-col h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover hover:border-transparent"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-brand">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-[16px] text-ink">{t(`partnersIntro.items.${item.labelKey}`)}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-steel flex-1">{t(`partnersIntro.items.${item.bodyKey}`)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink group-hover:text-brand-deep transition-colors">
                    {t('partnersIntro.learnMore')}
                    <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                  </span>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
