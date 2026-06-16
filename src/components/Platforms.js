import React from 'react';
import { ArrowUpRight, ShoppingBag, Store, Bike, Wrench } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { platforms } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const icons = {
  customer: ShoppingBag,
  seller: Store,
  delivery: Bike,
  services: Wrench,
};

export default function Platforms() {
  const { t, lang } = useLanguage();

  return (
    <section id="platforms" className="py-20 md:py-28 border-t border-line bg-mist/40">
      <div className="container-hub">
        <ScrollReveal>
          <p className="eyebrow mb-4">{t('platformsSection.eyebrow')}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink max-w-[560px]">
            {t('platformsSection.title')}
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-steel max-w-[560px]">
            {t('platformsSection.body')}
          </p>
        </ScrollReveal>

        {/* connector rail (desktop only) */}
        <div className="relative mt-14 hidden lg:block">
          <div className="absolute left-0 right-0 top-[34px] border-t border-dashed border-line" aria-hidden="true" />
        </div>

        <div className="mt-6 lg:mt-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {platforms.map((p, i) => {
            const Icon = icons[p.id];
            return (
              <ScrollReveal key={p.id} delay={i * 0.08} className="h-full">
                <div className="group relative h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover hover:border-transparent">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] tracking-[0.2em] text-steel/70">{p.node}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-brand">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display font-semibold text-lg text-ink">{p.name[lang]}</h3>
                  <p className="mt-1 text-[13px] font-medium text-brand-deep">{p.tagline[lang]}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-steel">{p.description[lang]}</p>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-brand-deep transition-colors"
                  >
                    {p.cta[lang]}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
