import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { faqs } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.22, 1, 0.36, 1];

function FaqItem({ item, index, isOpen, onToggle, lang }) {
  return (
    <ScrollReveal delay={index * 0.04} className="border-b border-line">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-mono text-[11px] tracking-[0.2em] text-steel/60 pt-1.5 shrink-0">
          Q{String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 font-display font-semibold text-[16px] md:text-[17px] text-ink group-hover:text-brand-deep transition-colors">
          {item.q[lang]}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease }}
          className="shrink-0 mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink"
        >
          <Plus className="h-3.5 w-3.5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-[52px] pr-10 text-[14.5px] leading-relaxed text-steel max-w-[640px]">
              {item.a[lang]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </ScrollReveal>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const { t, lang } = useLanguage();

  return (
    <section id="faq" className="py-20 md:py-28 border-t border-line">
      <div className="container-hub">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
          <div>
            <ScrollReveal>
              <p className="eyebrow mb-4">{t('faqSection.eyebrow')}</p>
              <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink">
                {t('faqSection.title')}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-steel max-w-[360px]">
                {t('faqSection.body')}
              </p>
            </ScrollReveal>
          </div>

          <div>
            {faqs.map((item, i) => (
              <FaqItem
                key={item.q.en}
                item={item}
                index={i}
                lang={lang}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
