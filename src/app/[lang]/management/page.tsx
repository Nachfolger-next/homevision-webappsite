import { managementAreaSchema } from '@/lib/management-areas';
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
import RemotehostlyNote from '@/components/RemotehostlyNote';
import ContactForm from '@/components/ContactForm';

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
            "el": "Αναλαμβάνουμε τις τιμές, τις κρατήσεις, την επικοινωνία με τους επισκέπτες και τον καθαρισμό του διαμερίσματός σας στη Θεσσαλονίκη, στην Περαία και στη Χαλκιδική.",
            "en": "We manage nightly rates, bookings, guest messages and cleaning for your short-term rental in Thessaloniki.",
            "ru": "Мы управляем ценами и бронированиями, общаемся с гостями и организуем уборку вашей квартиры в Салониках.",
            "tr": "Selanik’te kısa dönem kiraladığınız dairenin fiyatlarını, rezervasyonlarını, misafir iletişimini ve temizliğini yönetiyoruz.",
            "bg": "Поемаме цените, резервациите, общуването с гостите и почистването на вашия апартамент за краткосрочно отдаване в Солун.",
            "he": "אנחנו מטפלים בתמחור הלילות, בהזמנות, בתקשורת עם האורחים ובניקיון הדירה שלכם להשכרה קצרת טווח בסלוניקי."
        },
    },
    intro: {
        heading: { de: "Komplettverwaltung in Thessaloniki",
            "el": "Πλήρης διαχείριση στη Θεσσαλονίκη",
            "en": "Full management in Thessaloniki",
            "ru": "Полное управление в Салониках",
            "tr": "Selanik’te tam yönetim",
            "bg": "Пълно управление в Солун",
            "he": "ניהול מלא בסלוניקי"
        },
        text: { de: "Die Komplettverwaltung umfasst Reinigung, Wäscheservice und Wartung zwischen den Aufenthalten sowie Preise, Kalender und Gästekommunikation.",
            "el": "Η πλήρης διαχείριση περιλαμβάνει τον συντονισμό της καθαριότητας, του ιματισμού και της συντήρησης ανάμεσα στις κρατήσεις, μαζί με τις τιμές, το ημερολόγιο και τα μηνύματα των επισκεπτών.",
            "en": "Full management covers cleaning, linen and maintenance between bookings, together with pricing, calendars and guest messages.",
            "ru": "Полное управление включает уборку, смену белья и обслуживание между заездами, а также цены, календарь и переписку с гостями.",
            "tr": "Tam yönetim; konaklamalar arasında temizlik, çarşaf değişimi ve bakımın yanı sıra fiyatlandırma, takvim ve misafir mesajlarını kapsar.",
            "bg": "Пълното управление включва почистване, смяна на бельо и поддръжка между резервациите, както и цени, календар и съобщения от гости.",
            "he": "ניהול מלא כולל ניקיון, החלפת מצעים ותחזוקה בין ההזמנות, יחד עם תמחור, לוח הזמנות ותקשורת עם האורחים."
        },
        fees: { de: "Leistungen und Geb\u00FChren",
            "el": "Υπηρεσίες και χρεώσεις",
            "en": "Services and fees",
            "ru": "Услуги и цены",
            "tr": "Hizmetler ve ücretler",
            "bg": "Услуги и цени",
            "he": "שירותים ומחירים"
        },
    },
};

const getLocalized = (obj: any, lang: string) => obj[lang] || obj['en'] || '';

const services = {
    title1: { de: "Betrieb und Logistik", el: "Λειτουργίες & Logistics", en: "Operations & Logistics", ru: "Операции и логистика", tr: "Operasyonlar ve Lojistik", bg: "Операции и логистика", he: "תפעול ולוגיסטיקה" },
    items1: [
        { de: "Reinigung nach Hotelstandard", el: "Συντονισμός επαγγελματικού καθαρισμού", en: "Hotel-grade Cleaning", ru: "Уборка гостиничного уровня", tr: "Otel Standartlarında Temizlik", bg: "Почистване на хотелско ниво", he: "ניקיון ברמת מלון" },
        { de: "Hochwertiger W\u00E4scheservice", el: "Διαχείριση Premium Λευκών Ειδών & Ιματισμού", en: "Premium Linen Management", ru: "Управление постельным бельем премиум-класса", tr: "Premium Nevresim Yönetimi", bg: "Управление на премиум спално бельо", he: "ניהול מצעי פרימיום" },
        { de: "Regelm\u00E4\u00DFige Wartung", el: "Τακτική & Προληπτική Συντήρηση", en: "Routine Maintenance", ru: "Регулярное техническое обслуживание", tr: "Rutin Bakım", bg: "Рутинна поддръжка", he: "תחזוקה שוטפת" },
        { de: "Schadenskontrollen", el: "Άμεση Αποκατάσταση & Επιθεωρήσεις Ζημιών", en: "Damage Inspections", ru: "Проверки на наличие повреждений", tr: "Hasar Denetimleri", bg: "Инспекции за щети", he: "בדיקות נזקים" }
    ],
    img1: "/mgmt-operations.webp",

    title2: { de: "Betreuung der G\u00E4ste", el: "Εμπειρία Επισκεπτών", en: "Guest Experience", ru: "Впечатления гостей", tr: "Misafir Deneyimi", bg: "Изживяване за гостите", he: "חווית אורח" },
    items2: [
        { de: "Concierge-Unterst\u00FCtzung rund um die Uhr", el: "Υποστήριξη και επικοινωνία επισκεπτών", en: "24/7 Concierge Support", ru: "Круглосуточная поддержка консьержа", tr: "7/24 Concierge Desteği", bg: "24/7 поддръжка от консиерж", he: "תמיכת קונסיירז' 24/7" },
        { de: "Pers\u00F6nlicher Check-in (Premium)", el: "VIP Υποδοχή & Προσωπικό Check-in", en: "In-person Check-in (Premium)", ru: "Личная регистрация (премиум)", tr: "Yüz Yüze Giriş (Premium)", bg: "Лично настаняване (премиум)", he: "צ'ק אין אישי (פרימיום)" },
        { de: "Ausgew\u00E4hlte lokale Empfehlungen", el: "Επιλεγμένοι Τοπικοί Οδηγοί & Προτάσεις", en: "Curated Local Guides", ru: "Кураторские местные путеводители", tr: "Özenle Hazırlanmış Yerel Rehberler", bg: "Подбрани местни гидове", he: "מדריכים מקומיים מותאמים" },
        { de: "Willkommensgeschenke", el: "Premium Welcome Basket (Δώρο Καλωσορίσματος)", en: "Welcome Gifts", ru: "Приветственные подарки", tr: "Hoşgeldin Hediyeleri", bg: "Подаръци за добре дошли", he: "מתנות קבלת פנים" }
    ],
    img2: "/mgmt-experience.webp",

    title3: { de: "Ertragsoptimierung", el: "Βελτιστοποίηση Εσόδων", en: "Revenue Optimization", ru: "Оптимизация доходов", tr: "Gelir Optimizasyonu", bg: "Оптимизация на приходите", he: "ייעול הכנסות" },
    items3: [
        { de: "Algorithmen f\u00FCr dynamische Preise", el: "Αλγόριθμοι Δυναμικής Τιμολόγησης ανά Ημέρα", en: "Dynamic Pricing Algorithms", ru: "Алгоритмы динамического ценообразования", tr: "Dinamik Fiyatlandırma Algoritmaları", bg: "Алгоритми за динамично ценообразуване", he: "אלגוריתמי תמחור דינמי" },
        { de: "Vertrieb \u00FCber mehrere Plattformen", el: "Πολυκαναλική Διανομή (Airbnb, Booking, VRBO)", en: "Multi-channel Distribution", ru: "Многоканальное распространение", tr: "Çok Kanallı Dağıtım", bg: "Многоканално разпространение", he: "הפצה רב־ערוצית" },
        { de: "Website f\u00FCr Direktbuchungen (0 % Provision)", el: "Κανάλι απευθείας κρατήσεων", en: "Direct Booking Website (0% Commission)", ru: "Сайт прямого бронирования", tr: "Doğrudan Rezervasyon Sitesi", bg: "Уебсайт за директни резервации", he: "אתר הזמנות ישירות" },
        { de: "Meldepflichten und Steuern", el: "Ενημέρωση για θέματα συμμόρφωσης", en: "Legal Compliance & Taxes", ru: "Законодательство и налоги", tr: "Yasal Uyum ve Vergiler", bg: "Законово съответствие и данъци", he: "ציות לחוק ומיסים" },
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
                        href={lang === 'el' ? '#owner-assessment' : `/${lang}/contact`}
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
                        <Link href={`/${lang}/services`}>{lang === 'el' ? 'Κόστος διαχείρισης και προμήθεια Airbnb' : content.intro.fees[lang]}</Link>
                    </div>
                    <RemotehostlyNote lang={lang} className="mt-6 text-left" />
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

            {lang === 'el' && (
                <>
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        '@id': 'https://www.homevision.gr/el/management#service',
                        name: 'Διαχείριση Airbnb και βραχυχρόνιας μίσθωσης στη Θεσσαλονίκη',
                        serviceType: 'Διαχείριση ακινήτων βραχυχρόνιας μίσθωσης',
                        url: 'https://www.homevision.gr/el/management',
                        provider: { '@id': 'https://www.homevision.gr' },
                        areaServed: managementAreaSchema('el'),
                        description: 'Διαχείριση κρατήσεων, δυναμική τιμολόγηση, επικοινωνία επισκεπτών και συντονισμός καθαρισμού και ιματισμού.',
                    }) }} />
                    <section className="container py-16 md:py-24">
                        <div className="max-w-3xl mb-10">
                            <h2 className="font-serif text-3xl md:text-5xl mb-5">Έχετε ακίνητο στη Θεσσαλονίκη, στην Περαία ή στη Χαλκιδική;</h2>
                            <p className="text-[var(--color-neutral-600)] leading-relaxed">Η Homevision αναλαμβάνει τη διαχείριση διαμερισμάτων βραχυχρόνιας μίσθωσης στη Θεσσαλονίκη, στην Περαία και στη Χαλκιδική. Είτε ξεκινάτε τώρα είτε έχετε ήδη αγγελία στο Airbnb ή στην Booking.com, αξιολογούμε το ακίνητο και τις ανάγκες του πριν προτείνουμε συνεργασία.</p>
                        </div>
                        <div className="grid gap-6 md:grid-cols-3">
                            {[
                                { title: 'Ακίνητο που δεν έχει φιλοξενήσει ακόμη', text: 'Εξετάζουμε περιοχή, κατάσταση, υπνοδωμάτια, παροχές και δυνατότητα πρόσβασης. Συζητάμε τις προετοιμασίες που απαιτούνται πριν μπει στην αγορά.' },
                                { title: 'Airbnb που λειτουργεί ήδη', text: 'Συγκρίνουμε την υπάρχουσα απόδοση, τις τιμές και τα λειτουργικά έξοδα. Στόχος είναι να αποφασίσουμε αν μια αλλαγή διαχείρισης συμφέρει πραγματικά.' },
                                { title: 'Ιδιοκτήτης που μένει μακριά', text: 'Συντονίζουμε κρατήσεις, επισκέπτες και την καθημερινή λειτουργία του ακινήτου. Συμφωνούμε εκ των προτέρων πώς εγκρίνονται έξοδα και πώς ενημερώνεστε.' },
                            ].map(item => (
                                <div key={item.title} className="rounded-2xl border border-[var(--color-neutral-200)] bg-white p-6">
                                    <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
                                    <p className="text-sm leading-relaxed text-[var(--color-neutral-600)]">{item.text}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 space-y-3">
                            <p><Link className="text-[var(--color-accent-dark)] underline underline-offset-4" href="/el/services">Τι περιλαμβάνει η διαχείριση Airbnb και πώς υπολογίζεται η προμήθεια;</Link></p>
                            <p><Link className="text-[var(--color-accent-dark)] underline underline-offset-4" href="/el/journal/short-term-vs-long-term-rentals">Airbnb ή μακροχρόνια μίσθωση; Συγκρίνετε τα έσοδα και τα έξοδα.</Link></p>
                            <p><Link className="text-[var(--color-accent-dark)] underline underline-offset-4" href="/el/portfolio">Δείτε ακίνητα που διαχειριζόμαστε.</Link></p>
                        </div>
                    </section>
                    <section id="change-management" className="container !py-12 md:!py-20">
                        <div className="max-w-3xl mb-10">
                            <h2 className="font-serif text-3xl md:text-5xl mb-5">Θέλετε να αλλάξετε εταιρεία διαχείρισης Airbnb;</h2>
                            <p className="leading-relaxed text-[var(--color-neutral-600)]">Αν το διαμέρισμά σας λειτουργεί ήδη, δεν σημαίνει απαραίτητα ότι πρέπει να δημιουργηθεί νέα αγγελία από το μηδέν. Πρώτα εξετάζουμε τι έχει αποδώσει η υπάρχουσα καταχώριση, ποιος ελέγχει τους λογαριασμούς και τι προβλέπει η προηγούμενη συμφωνία. Η δυνατότητα διατήρησης της καταχώρισης και των αξιολογήσεων εξαρτάται από την πλατφόρμα και τα δικαιώματα πρόσβασης.</p>
                        </div>
                        <div className="grid gap-6 md:grid-cols-3">
                            {[
                                { title: '1. Αποτίμηση της απόδοσης', text: 'Εξετάζουμε κρατήσεις, διανυκτερεύσεις, τιμές και έξοδα, ιδανικά για τους τελευταίους 12 μήνες. Συγκρίνουμε το ποσό που μένει στον ιδιοκτήτη και όχι απλώς τον τζίρο.' },
                                { title: '2. Έλεγχος της μετάβασης', text: 'Καταγράφουμε επερχόμενες κρατήσεις, πρόσβαση στις αγγελίες, ημερολόγια, κλειδιά και υποχρεώσεις. Συζητάμε τη μετάβαση χωρίς να υποσχόμαστε μεταφορά λογαριασμών ή αξιολογήσεων.' },
                                { title: '3. Πρόταση συνεργασίας', text: 'Αξιολογούμε τι μπορεί να βελτιωθεί στην τιμολόγηση, την παρουσίαση και τη λειτουργία, με σαφείς υπηρεσίες, βάση αμοιβής και έξοδα πριν συμφωνηθεί η ανάληψη.' },
                            ].map(item => (
                                <div key={item.title} className="border-t border-[var(--color-neutral-200)] pt-6">
                                    <h3 className="font-serif text-xl mb-3">{item.title}</h3>
                                    <p className="leading-relaxed text-[var(--color-neutral-600)] text-sm md:text-base">{item.text}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-8"><Link href="#owner-assessment" className="text-[var(--color-accent-dark)] font-medium underline underline-offset-4">Συζητήστε μαζί μας την αλλαγή διαχείρισης</Link></p>
                    </section>
                    <section id="owner-assessment" className="scroll-mt-24 bg-[var(--color-neutral-100)] py-16 md:py-24">
                        <div className="container grid gap-10 md:grid-cols-2 items-start">
                            <div>
                                <h2 className="font-serif text-3xl md:text-5xl mb-5">Δωρεάν αξιολόγηση για το ακίνητό σας</h2>
                                <p className="leading-relaxed text-[var(--color-neutral-600)] mb-5">Πείτε μας σε ποια περιοχή βρίσκεται, τι παροχές έχει και αν διαθέτει ήδη αγγελία. Θα συζητήσουμε τις επιλογές διαχείρισης, τα πιθανά έσοδα και τα έξοδα, χωρίς δέσμευση.</p>
                                <p className="text-sm text-[var(--color-neutral-500)]">Δεν υποσχόμαστε συγκεκριμένη πληρότητα ή εισόδημα. Η εκτίμηση εξαρτάται από τα χαρακτηριστικά του ακινήτου, την αγορά και τη συμφωνία συνεργασίας.</p>
                                <p className="mt-6"><Link href="/el#calculator" className="text-[var(--color-accent-dark)] underline underline-offset-4">Συγκρίνετε προαιρετικά τα δύο σενάρια μίσθωσης</Link></p>
                            </div>
                            <ContactForm lang="el" intent="owner" />
                        </div>
                    </section>
                </>
            )}

            {/* The Homevision Standard — Cinematic 50-Point Inspection */}
            <QualityInspection lang={lang} />

            <CallToAction lang={lang} />
            <Footer lang={lang} />
        </main>
    );
}

