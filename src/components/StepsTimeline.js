import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.22, 1, 0.36, 1];

// Vertical step timeline — connecting line draws downward and each
// step settles in with a short stagger as it scrolls into view.
export default function StepsTimeline({ steps, dark = false }) {
  const { lang } = useLanguage();

  return (
    <div className="relative">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease }}
        style={{ transformOrigin: 'top' }}
        className={`absolute left-[19px] top-2 bottom-2 w-px ${dark ? 'bg-white/15' : 'bg-line'}`}
        aria-hidden="true"
      />

      <ol className="space-y-9">
        {steps.map((step, i) => (
          <motion.li
            key={step.title.en}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.12, ease }}
            className="relative pl-14"
          >
            <span
              className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full font-mono text-[13px] font-semibold ${
                dark ? 'bg-white text-ink' : 'bg-ink text-white'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h4 className={`font-display font-semibold text-[16px] pt-2 ${dark ? 'text-white' : 'text-ink'}`}>{step.title[lang]}</h4>
            <p className={`mt-1 text-[14px] leading-relaxed max-w-[440px] ${dark ? 'text-white/60' : 'text-steel'}`}>{step.body[lang]}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
