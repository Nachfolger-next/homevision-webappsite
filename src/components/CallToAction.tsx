'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Locale } from '@/i18n-config';
import MagneticButton from '@/components/ui/MagneticButton';

const content = {
    title: { de: "M\u00F6chten Sie das Potenzial Ihrer Immobilie aussch\u00F6pfen?",
        el: 'Πώς θέλετε να αξιοποιήσετε το ακίνητό σας;',
        en: 'Ready to Unlock Your Property\'s Full Potential?',
        ru: 'Готовы раскрыть полный потенциал вашей недвижимости?',
        tr: 'Mülkünüzün Tüm Potansiyelini Açığa Çıkarmaya Hazır Mısınız?',
        bg: 'Готови ли сте да разкриете пълния потенциал на имота си?',
        he: 'מוכנים לשחרר את הפוטנציאל המלא של הנכס?',
    },
    subtitle: { de: "Jeder Monat mit Leerstand oder geringen Ertr\u00E4gen kostet Einnahmen. Gemeinsam verbessern wir das, unabh\u00E4ngig davon, wo Sie wohnen.",
        el: 'Συζητήστε μαζί μας τα έσοδα και τα έξοδα του ακινήτου σας.',
        en: 'Every month your property sits idle — or underperforms — you lose income. Let\'s change that, no matter where you live.',
        ru: 'Каждый месяц, когда ваша недвижимость простаивает или недорабатывает, вы теряете доход. Давайте это изменим, где бы вы ни жили.',
        tr: 'Mülkünüz boş durduğu veya düşük performans gösterdiği her ay, gelir kaybedıyorsunuz. Nerede yaşarsanız yaşayın, bunu değiştirelim.',
        bg: 'Всеки месец, в който имотът ви стои празен или не работи на пълна мощност, губите приходи. Нека променим това, където и да живеете.',
        he: 'כל חודש שהנכס שלכם עומד ריק או מתפקד מתחת, אתם מפסידים הכנסות. בואו נשנה את זה, לא משנה איפה אתם גרים.',
    },
    cta: { de: "Kontakt aufnehmen",
        el: 'Επικοινωνήστε Μαζί Μας',
        en: 'Get in Touch',
        ru: 'Свяжитесь с нами',
        tr: 'Bize Ulaşın',
        bg: 'Свържете се с нас',
        he: 'צרו קשר',
    },
    ctaSecondary: { de: "Ertragsprognose anfordern",
        el: 'Ζητήστε δωρεάν αξιολόγηση',
        en: 'Request a Revenue Estimate',
        ru: 'Запросите оценку дохода',
        tr: 'Gelir Tahmini Talep Edin',
        bg: 'Поискайте оценка на приходите',
        he: 'בקשו הערכת הכנסות',
    },
};

const getLocalized = (obj: Record<string, string>, lang: string) => obj[lang] || obj['en'] || '';

export default function CallToAction({ lang, isContactPage }: { lang: Locale, isContactPage?: boolean }) {
    const defaultHref = `/${lang}/contact`;
    const targetHref = isContactPage ? '#contact-top' : defaultHref;

    return (
        <section className="relative py-32 md:py-40 overflow-hidden grain-overlay">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F1419] via-[#1a2a35] to-[#0F1419]" />

            {/* Decorative accent glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)]/10 rounded-full blur-[150px] pointer-events-none" />

            {/* Decorative dot grid */}
            <div
                className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            />

            <div className="container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Editorial rule */}
                    <span className="block w-16 h-[1px] bg-[var(--color-accent)] opacity-50 mx-auto mb-8" />

                    <h2 className="text-3xl md:text-6xl lg:text-7xl font-serif text-white mb-6 tracking-[-0.03em] leading-[1.2] md:leading-[1]">
                        {getLocalized(content.title, lang)}
                    </h2>

                    <p className="text-white/40 text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                        {getLocalized(content.subtitle, lang)}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <MagneticButton
                            href={targetHref}
                            className="bg-[var(--color-accent)] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.15em] font-bold hover:bg-[var(--color-accent-dark)] transition-colors group"
                            style={{ boxShadow: '0 8px 30px rgba(68, 125, 156, 0.3)' }}
                            magneticIntensity={0.2}
                        >
                            {getLocalized(content.cta, lang)}
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </MagneticButton>
                        <Link
                            href={lang === 'el' ? '/el/management#owner-assessment' : targetHref}
                            className="inline-flex items-center gap-2 text-white/50 text-xs uppercase tracking-[0.15em] font-medium border-b border-white/20 pb-1 hover:text-white hover:border-white/40 transition-all"
                        >
                            {getLocalized(content.ctaSecondary, lang)}
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

