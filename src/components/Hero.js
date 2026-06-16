import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import HeroOrbit from './HeroOrbit';
import { stats } from '../data/content';
import Counter from './Counter';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
      {/* subtle background grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E3E6F0 1px, transparent 1px), linear-gradient(to bottom, #E3E6F0 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-hub grid lg:grid-cols-2 gap-16 lg:gap-10 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow mb-5"
          >
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="h-display text-[2.6rem] leading-[1.08] sm:text-5xl md:text-[3.4rem] font-semibold text-ink"
          >
            {t('hero.titleLine1')}
            <br />
            {t('hero.titleLine2')}
            <br />
            <span className="text-brand">{t('hero.titleLine3')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-6 text-[17px] leading-relaxed text-steel max-w-[480px]"
          >
            {t('hero.body')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#platforms"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink text-white text-sm font-semibold px-6 py-3.5 transition-all hover:bg-brand hover:shadow-[0_14px_30px_-10px_rgba(255,62,141,0.5)]"
            >
              {t('hero.ctaExplore')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#partners"
              className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white text-ink text-sm font-semibold px-6 py-3.5 transition-all hover:border-ink"
            >
              {t('hero.ctaPartner')}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 max-w-[480px]"
          >
            {stats.map((s) => (
              <div key={s.labelKey}>
                <div className="h-display text-2xl md:text-[1.7rem] font-semibold text-ink">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-[12.5px] text-steel leading-snug">{t(`stats.${s.labelKey}`)}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="relative"
        >
          <HeroOrbit />
        </motion.div>
      </div>
    </section>
  );
}
