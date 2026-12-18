import Link from 'next/link';
import Image from 'next/image';
import { Locale } from '@/i18n-config';

const getLocalized = (obj: Record<string, string>, lang: string) => obj[lang] || obj['en'] || '';

const labels = {
    tagline: { de: "Immobilienverwaltung mit Liebe zum Detail.", el: 'Ανεβάζουμε τη διαχείριση ακινήτων σε τέχνη.', en: 'Elevating property management to an art form.', ru: 'Управление недвижимостью как искусство.', tr: 'Mülk yönetimini sanata dönüştürüyoruz.', bg: 'Издигаме управлението на имоти до изкуство.', he: 'מעלים את ניהול הנכסים לאמנות.' },
    locations: { de: "Thessaloniki \u2022 Chalkidiki \u2022 Athen \u2022 Inseln", el: 'Θεσσαλονίκη • Χαλκιδική • Αθήνα • Νησιά', en: 'Thessaloniki • Chalkidiki • Athens • Islands', ru: 'Салоники • Халкидики • Афины • Острова', tr: 'Selanik • Halkidiki • Atina • Adalar', bg: 'Солун • Халкидики • Атина • Острови', he: 'סלוניקי • חלקידיקי • אתונה • איים' },
    company: { de: "Unternehmen", el: 'Εταιρεία', en: 'Company', ru: 'Компания', tr: 'Şirket', bg: 'Компания', he: 'חברה' },
    aboutUs: { de: "\u00DCber uns", el: 'Η Εταιρεία', en: 'About Us', ru: 'О нас', tr: 'Hakkımızda', bg: 'За нас', he: 'אודות' },
    services: { de: "Leistungen", el: 'Υπηρεσίες', en: 'Services', ru: 'Услуги', tr: 'Hizmetler', bg: 'Услуги', he: 'שירותים' },
    owners: { de: "Eigent\u00FCmer", el: 'Ιδιοκτήτες', en: 'Owners', ru: 'Владельцам', tr: 'Sahipler', bg: 'За собственици', he: 'בעלים' },
    fullManagement: { de: "Komplettverwaltung", el: 'Πλήρης Διαχείριση', en: 'Full Management', ru: 'Полное управление', tr: 'Tam Yönetim', bg: 'Пълно управление', he: 'ניהול מלא' },
    digitalManagement: { de: "Digitale Verwaltung", el: 'Digital Διαχείριση', en: 'Digital Management', ru: 'Цифровое управление', tr: 'Dijital Yönetim', bg: 'Дигитално управление', he: 'ניהול דיגיטלי' },
    revenueCalculator: { de: "Ertragsrechner", el: 'Υπολογιστής Εσόδων', en: 'Revenue Calculator', ru: 'Калькулятор дохода', tr: 'Gelir Hesaplayıcı', bg: 'Калкулатор на приходи', he: 'מחשבון הכנסות' },
    contact: { de: "Kontakt", el: 'Επικοινωνία', en: 'Contact', ru: 'Контакты', tr: 'İletişim', bg: 'Контакт', he: 'צור קשר' },
    address: { de: "Thessaloniki, Griechenland", el: 'Θεσσαλονίκη, Ελλάδα', en: 'Thessaloniki, Greece', ru: 'Салоники, Греция', tr: 'Selanik, Yunanistan', bg: 'Солун, Гърция', he: 'סלוניקי, יוון' },
    copyright: { de: "Alle Rechte vorbehalten.", el: 'Με επιφύλαξη παντός δικαιώματος.', en: 'All rights reserved.', ru: 'Все права защищены.', tr: 'Tüm hakları saklıdır.', bg: 'Всички права запазени.', he: 'כל הזכויות שמורות.' },
    privacy: { de: "Datenschutz", el: 'Απόρρητο', en: 'Privacy', ru: 'Конфиденциальность', tr: 'Gizlilik', bg: 'Поверителност', he: 'פרטיות' },
    terms: { de: "Nutzungsbedingungen", el: 'Όροι', en: 'Terms', ru: 'Условия', tr: 'Şartlar', bg: 'Условия', he: 'תנאים' },
    portfolio: { de: "Unsere Immobilien", el: 'Portfolio', en: 'Portfolio', ru: 'Портфолио', tr: 'Portföy', bg: 'Портфолио', he: 'תיק עבודות' },
    journal: { de: "Journal", el: 'Journal', en: 'Journal', ru: 'Журнал', tr: 'Dergi', bg: 'Журнал', he: 'יומן' },
};

export default function Footer({ lang = 'en' as Locale }: { lang?: Locale }) {
    return (
        <footer className="bg-[#111] text-white/60 relative">
            <div className="container pt-24 pb-8">
                {/* Brand gradient line — signature element */}
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-40 mb-16" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Image
                            src="/logo-white.png"
                            alt="Homevision"
                            width={160}
                            height={36}
                            className="h-7 w-auto object-contain mb-4"
                        />
                        <p className="text-sm leading-relaxed text-white/30 max-w-xs">
                            {getLocalized(labels.tagline, lang)}<br />
                            {getLocalized(labels.locations, lang)}
                        </p>
                    </div>

                    {/* Company */}
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-medium mb-4 block">{getLocalized(labels.company, lang)}</span>
                        <ul className="space-y-3">
                            <li><Link href={`/${lang}/about`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.aboutUs, lang)}</Link></li>
                            <li><Link href={`/${lang}/services`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.services, lang)}</Link></li>
                            <li><Link href={`/${lang}/portfolio`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.portfolio, lang)}</Link></li>
                            {lang === 'el' && <li><Link href={`/${lang}/journal`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.journal, lang)}</Link></li>}
                        </ul>
                    </div>

                    {/* Owners */}
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-medium mb-4 block">{getLocalized(labels.owners, lang)}</span>
                        <ul className="space-y-3">
                            <li><Link href={`/${lang}/management`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.fullManagement, lang)}</Link></li>
                            <li><Link href={`/${lang}/digital`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.digitalManagement, lang)}</Link></li>
                            <li><Link href={`/${lang}#calculator`} className="text-sm hover:text-white transition-colors">{getLocalized(labels.revenueCalculator, lang)}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/25 font-medium mb-4 block">{getLocalized(labels.contact, lang)}</span>
                        <ul className="space-y-3 text-sm">
                            <li><a href="tel:+306949413865" className="hover:text-white transition-colors">+30 694 941 3865</a></li>
                            <li><a href="mailto:info@homevision.gr" className="hover:text-white transition-colors">info@homevision.gr</a></li>
                            <li>Εδμόνδου Ροστάν 9, 54641</li>
                            <li>{getLocalized(labels.address, lang)}</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/[0.06] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[11px] text-white/20 tracking-wider">© {new Date().getFullYear()} Homevision IKE. {getLocalized(labels.copyright, lang)}</p>
                    <div className="flex gap-6 items-center">
                        <a href="https://www.instagram.com/homevision.gr/" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-colors" aria-label="Instagram">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                        </a>
                        <Link href={`/${lang}/privacy`} className="text-[11px] text-white/20 hover:text-white transition-colors tracking-wider">{getLocalized(labels.privacy, lang)}</Link>
                        <Link href={`/${lang}/terms`} className="text-[11px] text-white/20 hover:text-white transition-colors tracking-wider">{getLocalized(labels.terms, lang)}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

