import { pageMetadata } from '@/lib/seo';
import { type Locale } from '@/i18n-config';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CallToAction from '@/components/CallToAction';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import VideoBackground from '@/components/VideoBackground';
import QualityInspection from '@/components/QualityInspection';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return pageMetadata('management', lang);
}

const content = {
    hero: {
        title: { de: "Airbnb-Verwaltung in Thessaloniki",
            "el": "Διαχείριση Airbnb στη Θεσσαλονίκη",
            "en": "Airbnb management in Thessaloniki",
            "ru": "Управление арендой в Салониках",
            "tr": "Selanik’te Airbnb yönetimi",
            "bg": "Управление на имоти в Солун",
            "he": "ניהול דירות נופש בסלוניקי"
        },
        subtitle: { de: "Wir \u00FCbernehmen Preise, Buchungen, G\u00E4stekommunikation und Reinigung f\u00FCr Ihre Ferienwohnung in Thessaloniki.",
            "el": "Αναλαμβάνουμε τις τιμές, τις κρατήσεις, την επικοινωνία με τους επισκέπτες και τον καθαρισμό του διαμερίσματός σας στη Θεσσαλονίκη.",
            "en": "We manage nightly rates, bookings, guest messages and cleaning for your short-term rental in Thessaloniki.",
            "ru": "Мы управляем ценами и бронированиями, общаемся с гостями и организуем уборку вашей квартиры в Салониках.",
            "tr": "Selanik’te kısa dönem kiraladığınız dairenin fiyatlarını, rezervasyonlarını, misafir iletişimini ve temizliğini yönetiyoruz.",
            "bg": "Поемаме цените, резервациите, общуването с гостите и почистването на вашия апартамент за краткосрочно отдаване в Солун.",
            "he": "אנחנו מטפלים בתמחור הלילות, בהזמנות, בתקשורת עם האורחים ובניקיון הדירה שלכם להשכרה קצרת טווח בסלוניקי."
        },
    },
    intro: {
        heading: { de: "Vollst\u00E4ndige Verwaltung oder Betreuung aus der Ferne?",
            "el": "Πλήρης ή απομακρυσμένη διαχείριση;",
            "en": "Full or remote management?",
            "ru": "Полное или удалённое управление?",
            "tr": "Tam yönetim mi, uzaktan yönetim mi?",
            "bg": "Пълно или дистанционно управление?",
            "he": "ניהול מלא או ניהול מרחוק?"
        },
        text: { de: "Bei der Komplettverwaltung koordinieren wir Reinigung, W\u00E4sche und Wartung zwischen den Aufenthalten. Wenn Sie bereits ein Reinigungsteam und einen Handwerker vor Ort haben, \u00FCbernehmen wir Preise, Kalender und G\u00E4stekommunikation aus der Ferne.",
            "el": "Αν θέλετε να αναλάβουμε και τις εργασίες στο ακίνητο, η πλήρης διαχείριση περιλαμβάνει τον συντονισμό της καθαριότητας, του ιματισμού και της συντήρησης ανάμεσα στις κρατήσεις. Αν έχετε ήδη δικό σας συνεργείο και τεχνικό, δείτε την απομακρυσμένη διαχείριση για τις τιμές, το ημερολόγιο και τα μηνύματα των επισκεπτών.",
            "en": "Choose full management if you want us to coordinate cleaning, linen and maintenance between bookings. If you already have local cleaners and a maintenance contact, explore remote management for pricing, calendars and guest messages.",
            "ru": "При полном управлении мы организуем уборку, смену белья и обслуживание между заездами. Если у вас уже есть уборщики и мастер, рассмотрите удалённое управление ценами, календарём и перепиской с гостями.",
            "tr": "Konaklamalar arasında temizlik, çarşaf değişimi ve bakımı da koordine etmemizi istiyorsanız tam yönetimi seçin. Kendi temizlik ekibiniz ve teknik servisiniz varsa fiyatlandırma, takvim ve misafir mesajları için uzaktan yönetimi inceleyin.",
            "bg": "При пълно управление координираме почистването, смяната на бельото и поддръжката между резервациите. Ако вече имате местен екип и техник, разгледайте дистанционното управление на цените, календара и съобщенията от гости.",
            "he": "בניהול מלא אנחנו מתאמים את הניקיון, החלפת המצעים והתחזוקה בין ההזמנות. אם כבר יש לכם צוות ניקיון ואיש תחזוקה מקומי, תוכלו לבחור בניהול מרחוק של המחירים, לוח ההזמנות והתקשורת עם האורחים."
        },
        fees: { de: "Leistungen und Geb\u00FChren",
            "el": "Υπηρεσίες και χρεώσεις",
            "en": "Services and fees",
            "ru": "Услуги и цены",
            "tr": "Hizmetler ve ücretler",
            "bg": "Услуги и цени",
            "he": "שירותים ומחירים"
        },
        remote: { de: "Verwaltung aus der Ferne",
            "el": "Απομακρυσμένη διαχείριση",
            "en": "Remote management",
            "ru": "Удалённое управление",
            "tr": "Uzaktan yönetim",
            "bg": "Дистанционно управление",
            "he": "ניהול מרחוק"
        },
    },
};

const getLocalized = (obj: any, lang: string) => obj[lang] || obj['en'] || '';

const services = {
    title1: { de: "Betrieb und Logistik", el: "Λειτουργίες & Logistics", en: "Operations & Logistics", ru: "Операции и логистика", tr: "Operasyonlar ve Lojistik", bg: "Операции и логистика", he: "תפעול ולוגיסטיקה" },
    items1: [
        { de: "Reinigung nach Hotelstandard", el: "Καθαρισμός Ξενοδοχειακού Επιπέδου (5 Αστέρων)", en: "Hotel-grade Cleaning", ru: "Уборка гостиничного уровня", tr: "Otel Standartlarında Temizlik", bg: "Почистване на хотелско ниво", he: "ניקיון ברמת מלון" },
        { de: "Hochwertiger W\u00E4scheservice", el: "Διαχείριση Premium Λευκών Ειδών & Ιματισμού", en: "Premium Linen Management", ru: "Управление постельным бельем премиум-класса", tr: "Premium Nevresim Yönetimi", bg: "Управление на премиум спално бельо", he: "ניהול מצעי פרימיום" },
        { de: "Regelm\u00E4\u00DFige Wartung", el: "Τακτική & Προληπτική Συντήρηση", en: "Routine Maintenance", ru: "Регулярное техническое обслуживание", tr: "Rutin Bakım", bg: "Рутинна поддръжка", he: "תחזוקה שוטפת" },
        { de: "Schadenskontrollen", el: "Άμεση Αποκατάσταση & Επιθεωρήσεις Ζημιών", en: "Damage Inspections", ru: "Проверки на наличие повреждений", tr: "Hasar Denetimleri", bg: "Инспекции за щети", he: "בדיקות נזקים" }
    ],
    img1: "/mgmt-operations.webp",

    title2: { de: "Betreuung der G\u00E4ste", el: "Εμπειρία Επισκεπτών", en: "Guest Experience", ru: "Впечатления гостей", tr: "Misafir Deneyimi", bg: "Изживяване за гостите", he: "חווית אורח" },
    items2: [
        { de: "Concierge-Unterst\u00FCtzung rund um die Uhr", el: "24/7 Υποστήριξη & Επικοινωνία (Άμεση Απόκριση)", en: "24/7 Concierge Support", ru: "Круглосуточная поддержка консьержа", tr: "7/24 Concierge Desteği", bg: "24/7 поддръжка от консиерж", he: "תמיכת קונסיירז' 24/7" },
        { de: "Pers\u00F6nlicher Check-in (Premium)", el: "VIP Υποδοχή & Προσωπικό Check-in", en: "In-person Check-in (Premium)", ru: "Личная регистрация (премиум)", tr: "Yüz Yüze Giriş (Premium)", bg: "Лично настаняване (премиум)", he: "צ'ק אין אישי (פרימיום)" },
        { de: "Ausgew\u00E4hlte lokale Empfehlungen", el: "Επιλεγμένοι Τοπικοί Οδηγοί & Προτάσεις", en: "Curated Local Guides", ru: "Кураторские местные путеводители", tr: "Özenle Hazırlanmış Yerel Rehberler", bg: "Подбрани местни гидове", he: "מדריכים מקומיים מותאמים" },
        { de: "Willkommensgeschenke", el: "Premium Welcome Basket (Δώρο Καλωσορίσματος)", en: "Welcome Gifts", ru: "Приветственные подарки", tr: "Hoşgeldin Hediyeleri", bg: "Подаръци за добре дошли", he: "מתנות קבלת פנים" }
    ],
    img2: "/mgmt-experience.webp",

    title3: { de: "Ertragsoptimierung", el: "Βελτιστοποίηση Εσόδων", en: "Revenue Optimization", ru: "Оптимизация доходов", tr: "Gelir Optimizasyonu", bg: "Оптимизация на приходите", he: "ייעול הכנסות" },
    items3: [
        { de: "Algorithmen f\u00FCr dynamische Preise", el: "Αλγόριθμοι Δυναμικής Τιμολόγησης ανά Ημέρα", en: "Dynamic Pricing Algorithms", ru: "Алгоритмы динамического ценообразования", tr: "Dinamik Fiyatlandırma Algoritmaları", bg: "Алгоритми за динамично ценообразуване", he: "אלגוריתמי תמחור דינמי" },
        { de: "Vertrieb \u00FCber mehrere Plattformen", el: "Πολυκαναλική Διανομή (Airbnb, Booking, VRBO)", en: "Multi-channel Distribution", ru: "Многоканальное распространение", tr: "Çok Kanallı Dağıtım", bg: "Многоканално разпространение", he: "הפצה רב־ערוצית" },
        { de: "Website f\u00FCr Direktbuchungen (0 % Provision)", el: "Ιστοσελίδα Απευθείας Κρατήσεων (0% Προμήθεια)", en: "Direct Booking Website (0% Commission)", ru: "Сайт прямого бронирования", tr: "Doğrudan Rezervasyon Sitesi", bg: "Уебсайт за директни резервации", he: "אתר הזמנות ישירות" },
        { de: "Meldepflichten und Steuern", el: "Νομική & Φορολογική Καθοδήγηση", en: "Legal Compliance & Taxes", ru: "Законодательство и налоги", tr: "Yasal Uyum ve Vergiler", bg: "Законово съответствие и данъци", he: "ציות לחוק ומיסים" },
        { de: "Monatliche Leistungsberichte", el: "Διαφανείς Μηνιαίες Αναφορές Απόδοσης", en: "Monthly Performance Reports", ru: "Ежемесячные отчеты о производительности", tr: "Aylık Performans Raporları", bg: "Месечни отчети за изпълнение", he: "דוחות ביצועים חודשיים" }
    ],
    img3: "/mgmt-revenue.webp"
};

export default async function ManagementPage({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;

    return (
        <main className="min-h-screen bg-[var(--color-background)]">
            <Header lang={lang} theme="dark" />

            {/* Hero Section - Video Background */}
            <section className="relative min-h-[70vh] md:min-h-[65vh] pt-32 flex items-end overflow-hidden grain-overlay">
                {/* Video Background */}
                <VideoBackground
                    src="/management-wide.mp4"
                    desktopOnly
                    poster="/management-poster.webp"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="container relative z-10 !pb-12 md:!pb-24">
                    <span className="editorial-rule mb-6 md:mb-8 block" style={{ background: 'white', opacity: 0.4 }} />
                    <h1 className="text-[2rem] md:text-6xl lg:text-7xl font-serif mb-4 md:mb-6 text-white tracking-[-0.03em] leading-[1.15] md:leading-[0.95]">
                        {getLocalized(content.hero.title, lang)}
                    </h1>
                    <p className="text-base md:text-xl text-white/70 font-light tracking-wide max-w-lg mb-6 md:mb-10 leading-relaxed">
                        {getLocalized(content.hero.subtitle, lang)}
                    </p>
                    {/* Editorial text-link CTA — preserves cinematic mood */}
                    <Link
                        href={`/${lang}/contact`}
                        className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/80 font-medium border-b border-white/30 pb-1 hover:text-white hover:border-white transition-all duration-300"
                    >
                        {({ de: "Kostenlose Bewertung anfordern", el: 'Δωρεάν Αξιολόγηση', en: 'Get a Free Assessment', ru: 'Бесплатная оценка', tr: 'Ücretsiz Değerlendirme', bg: 'Безплатна оценка', he: 'הערכה חינם' }[lang] || 'Get a Free Assessment')}
                        <ArrowRight size={12} />
                    </Link>
                </div>
            </section>

            {/* Introduction */}
            <section className="!py-16 md:!py-32 container">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)] font-medium mb-4 md:mb-6 block">
                        {({ de: "Umfassende Immobilienbetreuung", el: 'Πλήρης Διαχείριση', en: 'Full Service Management', ru: 'Полный комплекс услуг по управлению', tr: 'Tam Mülk Yönetimi', bg: 'Пълно обслужване при управление', he: 'ניהול שירות מלא' }[lang] || 'Full Service Management')}
                    </span>
                    <h2 className="text-3xl md:text-6xl font-serif mb-6 md:mb-8 text-[var(--color-text)] leading-[1.15] md:leading-[1]">
                        {getLocalized(content.intro.heading, lang)}
                    </h2>
                    <p className="text-base md:text-xl text-[var(--color-neutral-500)] leading-relaxed font-light">
                        {getLocalized(content.intro.text, lang)}
                    </p>
                    <div className="mt-8 flex justify-center flex-wrap gap-6 text-[var(--color-accent-dark)] underline underline-offset-4">
                        <Link href={`/${lang}/services`}>{content.intro.fees[lang]}</Link>
                        <Link href={`/${lang}/digital`}>{content.intro.remote[lang]}</Link>
                    </div>
                </div>
            </section>

            {/* Core Services Grid (Bento/Card Style) */}
            <section className="bg-[var(--color-neutral-100)] py-24 md:py-32">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: services.title1, items: services.items1, img: services.img1 },
                            { title: services.title2, items: services.items2, img: services.img2 },
                            { title: services.title3, items: services.items3, img: services.img3 }
                        ].map((service, idx) => (
                            <div key={idx} className="bg-white rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-500">
                                <div className="h-64 relative overflow-hidden">
                                    <Image
                                        src={service.img}
                                        alt={getLocalized(service.title, lang)}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                </div>
                                <div className="p-8 md:p-10">
                                    <h3 className="text-2xl font-serif mb-6 tracking-tight">{getLocalized(service.title, lang)}</h3>
                                    <ul className="space-y-4">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-[var(--color-neutral-600)]">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                                                {getLocalized(item, lang)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* The Homevision Standard — Cinematic 50-Point Inspection */}
            <QualityInspection lang={lang} />

            <CallToAction lang={lang} />
            <Footer lang={lang} />
        </main>
    );
}

