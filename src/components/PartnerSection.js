import React from 'react';
import { ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import StepsTimeline from './StepsTimeline';
import { useLanguage } from '../context/LanguageContext';

export default function PartnerSection({ content, icon: Icon, tone = 'light' }) {
  const isDark = tone === 'dark';
  const { t, lang } = useLanguage();

  return (
    <section
      id={content.id}
      className={`py-20 md:py-24 border-t border-line ${isDark ? 'bg-ink text-white' : 'bg-white'}`}
    >
      <div className="container-hub">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Left: intro + benefits */}
          <div>
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${isDark ? 'bg-white/10 text-brand' : 'bg-mist text-ink'}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <p className={isDark ? 'eyebrow-light' : 'eyebrow'}>{content.eyebrow[lang]}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <h2 className="h-display text-3xl md:text-[2.3rem] leading-[1.15] font-semibold">
                {content.title[lang]}
              </h2>
              <p className={`mt-4 text-[15px] leading-relaxed max-w-[460px] ${isDark ? 'text-white/65' : 'text-steel'}`}>
                {content.intro[lang]}
              </p>
              <a
                href={content.ctaUrl}
                target="_blank"
                rel="noreferrer"
                className={`mt-7 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold px-6 py-3.5 transition-all ${
                  isDark
                    ? 'bg-brand text-white hover:bg-white hover:text-ink'
                    : 'bg-ink text-white hover:bg-brand hover:shadow-[0_14px_30px_-10px_rgba(255,62,141,0.5)]'
                }`}
              >
                {content.ctaLabel[lang]}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </ScrollReveal>

            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              {content.benefits.map((b, i) => (
                <ScrollReveal key={b.title.en} delay={0.08 + i * 0.06}>
                  <h4 className={`font-display font-semibold text-[15px] ${isDark ? 'text-white' : 'text-ink'}`}>{b.title[lang]}</h4>
                  <p className={`mt-1.5 text-[13.5px] leading-relaxed ${isDark ? 'text-white/60' : 'text-steel'}`}>{b.body[lang]}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right: eligibility, documents, steps */}
          <div className="space-y-12">
            <div className="grid sm:grid-cols-2 gap-8">
              <ScrollReveal>
                <h3 className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-4 ${isDark ? 'text-white/50' : 'text-steel/70'}`}>
                  {t('partnerCommon.eligibility')}
                </h3>
                <ul className="space-y-3">
                  {content.eligibility.map((item) => (
                    <li key={item.en} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                      <CheckCircle2 className={`h-[18px] w-[18px] shrink-0 mt-0.5 ${isDark ? 'text-brand' : 'text-brand-deep'}`} strokeWidth={1.75} />
                      <span className={isDark ? 'text-white/75' : 'text-steel-dark'}>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={0.06}>
                <h3 className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-4 ${isDark ? 'text-white/50' : 'text-steel/70'}`}>
                  {t('partnerCommon.documents')}
                </h3>
                <ul className="space-y-3">
                  {content.documents.map((item) => (
                    <li key={item.en} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                      <FileText className={`h-[18px] w-[18px] shrink-0 mt-0.5 ${isDark ? 'text-white/40' : 'text-steel/50'}`} strokeWidth={1.75} />
                      <span className={isDark ? 'text-white/75' : 'text-steel-dark'}>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            <div>
              <ScrollReveal>
                <h3 className={`font-mono text-[11px] uppercase tracking-[0.2em] mb-7 ${isDark ? 'text-white/50' : 'text-steel/70'}`}>
                  {t('partnerCommon.registration')}
                </h3>
              </ScrollReveal>
              <StepsTimeline steps={content.steps} dark={isDark} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
