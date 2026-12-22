'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Locale } from '@/i18n-config';
import Link from 'next/link';
import Image from 'next/image';
import RemotehostlyNote from '@/components/RemotehostlyNote';

const getLocalized = (obj: Record<string, string>, lang: string): string => {
    return obj[lang] || obj['en'] || Object.values(obj)[0] || '';
};

export default function ServiceBundles({ lang }: { lang: Locale }) {
    const sectionTitle: Record<string, string> = { de: "Komplettverwaltung", el: 'Πλήρης Διαχείριση', en: 'Full Management', ru: 'Полное управление', tr: 'Tam Yönetim', bg: 'Пълно управление', he: 'ניהול מלא' };
    const sectionSubtitle: Record<string, string> = { de: "Wir kümmern uns um alles vor Ort. Sie verfolgen die Ergebnisse auf Ihrem Smartphone, wo immer Sie sind.", el: 'Αναλαμβάνουμε τα πάντα στο ακίνητο. Εσείς παρακολουθείτε τα αποτελέσματα από το κινητό σας, όπου κι αν βρίσκεστε.', en: 'We handle everything on the ground. You monitor results from your phone, wherever you are.', ru: 'Мы берём на себя всё на месте. Вы следите за результатами с телефона, где бы вы ни были.', tr: 'Sahada her şeyi biz üstleniyoruz. Sonuçları telefonunuzdan takip edersiniz, nerede olursanız olun.', bg: 'Ние поемаме всичко на място. Вие следите резултатите от телефона си, където и да сте.', he: 'אנחנו מטפלים בהכל בשטח. אתם עוקבים אחר התוצאות מהטלפון, בכל מקום.' };

    const content = {
        title: { de: "Komplettverwaltung", el: 'Πλήρης Διαχείριση', en: 'Full Management', ru: 'Полное управление', he: 'ניהול מלא', tr: 'Tam Yönetim', bg: 'Пълно управление' },
        description: { de: "Wir \u00FCbernehmen Anreise, Reinigung, Wartung und Notf\u00E4lle vor Ort. Sie verfolgen die Ergebnisse auf Ihrem Smartphone, wo immer Sie sind.",
            el: 'Αφήστε τα κλειδιά σε εμάς — εσείς απλά βλέπετε τα έσοδα. Αναλαμβάνουμε κάθε λεπτομέρεια.',
            en: 'We take care of everything on-site — guest check-ins, cleaning, maintenance, emergencies. You monitor results from your phone, wherever you are.',
            ru: 'Мы заботимся обо всём на месте — заселение, уборка, обслуживание. Вы отслеживаете результаты с телефона, где бы вы ни были.',
            tr: 'Sahada her şeyi biz hallederiz — misafir karşılama, temizlik, bakım, acil durumlar. Sonuçları telefonunuzdan takip edersiniz, nerede olursanız olun.',
            bg: 'Ние се грижим за всичко на място — настаняване, почистване, поддръжка. Вие проследявате резултатите от телефона си, където и да сте.',
            he: 'אנחנו מטפלים בהכל בשטח — קבלת אורחים, ניקיון, תחזוקה, מקרי חירום. אתם עוקבים אחר התוצאות מהטלפון, בכל מקום.',
        },
        features: [
            { de: "Buchungsverwaltung und Kommunikation", el: 'Διαχείριση Κρατήσεων & Επικοινωνία', en: 'Booking Management & Communication', ru: 'Управление бронированиями', tr: 'Rezervasyon Yönetimi & İletişim', bg: 'Управление на резервации', he: 'ניהול הזמנות ותקשורת' },
            { de: "Professionelle Reinigung und W\u00E4scheservice", el: 'Επαγγελματικός Καθαρισμός & Ιματισμός', en: 'Professional Cleaning & Linen', ru: 'Профессиональная уборка', tr: 'Profesyonel Temizlik & Çamaşır', bg: 'Професионално почистване', he: 'ניקיון מקצועי ומצעים' },
            { de: "Wartung und technischer Support", el: 'Συντήρηση & Τεχνική Υποστήριξη', en: 'Maintenance & Technical Support', ru: 'Техническое обслуживание', tr: 'Bakım & Teknik Destek', bg: 'Поддръжка и техническа подкрепа', he: 'תחזוקה ותמיכה טכנית' },
            { de: "Pers\u00F6nliche Begr\u00FC\u00DFung und Check-in", el: 'Υποδοχή & Check-in', en: 'In-person Welcome & Check-in', ru: 'Личная встреча и заселение', tr: 'Karşılama & Check-in', bg: 'Посрещане и настаняване', he: 'קבלת פנים וצ\'ק-אין' },
            { de: "Rechtliche und steuerliche Beratung", el: 'Νομική & Φορολογική Συμβουλευτική', en: 'Legal & Tax Consultation', ru: 'Юридическая и налоговая поддержка', tr: 'Hukuki & Vergi Danışmanlığı', bg: 'Правна и данъчна консултация', he: 'ייעוץ משפטי ומס' },
            { de: "Website f\u00FCr Direktbuchungen (0 % Provision)", el: 'Ιστοσελίδα Απευθείας Κρατήσεων (0% Προμήθεια)', en: 'Direct Booking Website (0% Commission)', ru: 'Сайт прямого бронирования', tr: 'Doğrudan Rezervasyon Sitesi', bg: 'Уебсайт за директни резервации', he: 'אתר הזמנות ישירות' },
        ],
        cta: { de: "Mehr erfahren", el: 'Μάθετε περισσότερα', en: 'Learn More', ru: 'Подробнее', tr: 'Daha Fazla', bg: 'Научете повече', he: 'למידע נוסף' },
        href: `/${lang}/management`,
        image: '/full_mgmt.webp',
    };

    return (
        <section className="py-20 md:py-28 bg-white overflow-hidden">
            <div className="container">

                {/* Asymmetric header — Right aligned */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
                    <div className="md:max-w-lg">
                        <span className="editorial-rule editorial-rule--accent mb-6 block" />
                        <h2 className="text-5xl md:text-7xl font-serif tracking-[-0.03em]">{getLocalized(sectionTitle, lang)}</h2>
                    </div>
                    <div className="md:max-w-sm md:text-right">
                        <p className="text-[var(--color-neutral-500)] text-base leading-relaxed">{getLocalized(sectionSubtitle, lang)}</p>
                    </div>
                </div>

                {/* Content Area — Asymmetric layout */}
                <div className="max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-8 md:gap-16 items-center"
                    >
                        {/* Visual Side — Larger proportion */}
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden group"
                            style={{ boxShadow: 'var(--shadow-dark)' }}>
                            <Image
                                src={content.image}
                                alt={getLocalized(content.title, lang)}
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-105"
                            />
                            {/* Brand-tinted hover overlay */}
                            <div className="absolute inset-0 bg-[var(--color-accent)]/0 group-hover:bg-[var(--color-accent)]/10 transition-colors duration-500" />
                        </div>

                        {/* Text Side */}
                        <div>
                            <h3 className="text-3xl md:text-4xl font-serif mb-4 tracking-[-0.02em]">
                                {content.title[lang] || content.title['en']}
                            </h3>
                            <p className="text-[var(--color-neutral-500)] mb-8 leading-relaxed">
                                {getLocalized(content.description, lang)}
                            </p>

                            <ul className="space-y-4 mb-10">
                                {content.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <div className="bg-[var(--color-warm)]/10 p-1 rounded-full text-[var(--color-warm)] mt-0.5 flex-shrink-0">
                                            <Check size={13} strokeWidth={3} />
                                        </div>
                                        <span className="text-sm">{getLocalized(feature, lang)}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={content.href}
                                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] font-bold border-b border-[var(--color-text)] pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all group"
                            >
                                {getLocalized(content.cta, lang)}
                                <ArrowRight size={15} className="transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                <RemotehostlyNote lang={lang} className="mt-12 max-w-3xl" />
            </div>
        </section>
    );
}

