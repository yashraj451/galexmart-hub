import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { platforms } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.22, 1, 0.36, 1];

const subjectKeys = ['general', 'seller', 'delivery', 'services', 'issue'];

export default function Contact() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: subjectKeys[0], message: '' });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-line bg-mist/40">
      <div className="container-hub">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
          <div>
            <ScrollReveal>
              <p className="eyebrow mb-4">{t('contactSection.eyebrow')}</p>
              <h2 className="h-display text-3xl md:text-[2.4rem] leading-[1.15] font-semibold text-ink max-w-[420px]">
                {t('contactSection.title')}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-steel max-w-[420px]">
                {t('contactSection.body')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="mt-10 space-y-5">
              <div className="flex items-center gap-3 text-[14.5px] text-steel-dark">
                <Mail className="h-[18px] w-[18px] text-steel/60" strokeWidth={1.75} />
                Team@galexmart.in
              </div>
              <div className="flex items-center gap-3 text-[14.5px] text-steel-dark">
                <MapPin className="h-[18px] w-[18px] text-steel/60" strokeWidth={1.75} />
                {t('contactSection.location')}
              </div>
              <div className="flex items-center gap-3 text-[14.5px] text-steel-dark">
                <Clock className="h-[18px] w-[18px] text-steel/60" strokeWidth={1.75} />
                {t('contactSection.responseTime')}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="mt-10">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel/70 mb-4">
                {t('contactSection.quickLinks')}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map((p) => (
                  <a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3 text-[13.5px] font-medium text-ink transition-colors hover:border-ink"
                  >
                    {p.name[lang]}
                    <ArrowUpRight className="h-3.5 w-3.5 text-steel/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-deep" />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-white p-7 md:p-9 shadow-card">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand-deep mb-5">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-ink">{t('contactSection.sentTitle')}</h3>
                  <p className="mt-2 text-[14.5px] text-steel max-w-[320px]">
                    {t('contactSection.sentBody')}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[13px] font-medium text-steel-dark mb-2">{t('contactSection.name')}</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={update('name')}
                        placeholder={t('contactSection.namePh')}
                        className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-steel/40 outline-none transition-colors focus:border-brand"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-steel-dark mb-2">{t('contactSection.email')}</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-steel/40 outline-none transition-colors focus:border-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-steel-dark mb-2">{t('contactSection.subject')}</label>
                    <select
                      value={form.subject}
                      onChange={update('subject')}
                      className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] text-ink outline-none transition-colors focus:border-brand appearance-none"
                    >
                      {subjectKeys.map((s) => (
                        <option key={s} value={s}>{t(`contactSection.subjects.${s}`)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-steel-dark mb-2">{t('contactSection.message')}</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={update('message')}
                      placeholder={t('contactSection.messagePh')}
                      className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-steel/40 outline-none transition-colors focus:border-brand resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-white text-sm font-semibold px-7 py-3.5 transition-all hover:bg-brand hover:shadow-[0_14px_30px_-10px_rgba(255,62,141,0.5)]"
                  >
                    {t('contactSection.send')}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
