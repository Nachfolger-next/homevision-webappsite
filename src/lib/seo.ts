import type { Metadata } from 'next';
import { i18n, type Locale } from '@/i18n-config';
import { getAlternates } from '@/lib/metadata';

/**
 * The one public address of the site. homevision.gr redirects here, so every
 * canonical, hreflang, sitemap and schema URL uses this host.
 */
export const SITE_URL = 'https://www.homevision.gr';

export const OG_IMAGE = {
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
    alt: 'Homevision',
};

const OG_LOCALE: Record<Locale, string> = {
    el: 'el_GR',
    en: 'en_US',
    ru: 'ru_RU',
    tr: 'tr_TR',
    bg: 'bg_BG',
    he: 'he_IL',
};

type Copy = { title: string; description: string };
export type PageKey =
    | 'home'
    | 'about'
    | 'services'
    | 'digital'
    | 'management'
    | 'portfolio'
    | 'contact'
    | 'journal'
    | 'properties'
    | 'privacy'
    | 'terms';

const PATHS: Record<PageKey, string> = {
    home: '',
    about: '/about',
    services: '/services',
    digital: '/digital',
    management: '/management',
    portfolio: '/portfolio',
    contact: '/contact',
    journal: '/journal',
    properties: '/properties',
    privacy: '/privacy',
    terms: '/terms',
};

// Titles carry no brand suffix: the root layout template adds " | Homevision".
// The home title is used as an absolute title and already contains the brand.
const COPY: Record<PageKey, Record<Locale, Copy>> = {
    home: {
        el: { title: 'Homevision | Διαχείριση Βραχυχρόνιας Μίσθωσης στη Θεσσαλονίκη', description: 'Επαγγελματική διαχείριση Airbnb και βραχυχρόνιας μίσθωσης στη Θεσσαλονίκη. Δυναμική τιμολόγηση, καθαρισμός, επικοινωνία με επισκέπτες και πλήρης διαφάνεια εσόδων.' },
        en: { title: 'Homevision | Premium Property Management in Greece', description: 'Maximize your property revenue with complete peace of mind. Premium short-term rental management, dynamic pricing and fully transparent operations in Thessaloniki.' },
        ru: { title: 'Homevision | Управление посуточной арендой в Греции', description: 'Профессиональное управление краткосрочной арендой в Салониках: динамическое ценообразование, уборка, общение с гостями и полная прозрачность доходов.' },
        tr: { title: 'Homevision | Yunanistan’da Kısa Dönem Kiralama Yönetimi', description: 'Selanik’te profesyonel kısa dönem kiralama yönetimi: dinamik fiyatlandırma, temizlik, misafir iletişimi ve tamamen şeffaf gelir raporlaması.' },
        bg: { title: 'Homevision | Управление на краткосрочни наеми в Гърция', description: 'Професионално управление на краткосрочни наеми в Солун: динамично ценообразуване, почистване, комуникация с гостите и пълна прозрачност на приходите.' },
        he: { title: 'Homevision | ניהול השכרה לטווח קצר ביוון', description: 'ניהול מקצועי של השכרה לטווח קצר בסלוניקי: תמחור דינמי, ניקיון, תקשורת עם אורחים ושקיפות מלאה בהכנסות.' },
    },
    about: {
        el: { title: 'Η Εταιρεία', description: 'Γνωρίστε την ομάδα της Homevision στη Θεσσαλονίκη: η ιστορία, οι αξίες και ο τρόπος που φροντίζουμε το ακίνητό σας σαν δικό μας.' },
        en: { title: 'About Us', description: 'Meet the team behind Homevision. Our story, values and mission to elevate short-term rental hospitality in Greece.' },
        ru: { title: 'О нас', description: 'Познакомьтесь с командой Homevision в Салониках: наша история, ценности и подход к управлению вашей недвижимостью.' },
        tr: { title: 'Hakkımızda', description: 'Selanik’teki Homevision ekibiyle tanışın: hikayemiz, değerlerimiz ve mülkünüze kendi mülkümüz gibi bakma yaklaşımımız.' },
        bg: { title: 'За нас', description: 'Запознайте се с екипа на Homevision в Солун: нашата история, ценности и подходът ни към вашия имот.' },
        he: { title: 'עלינו', description: 'הכירו את הצוות של Homevision בסלוניקי: הסיפור, הערכים והדרך שבה אנחנו מטפלים בנכס שלכם כאילו היה שלנו.' },
    },
    services: {
        el: { title: 'Υπηρεσίες & Τιμές', description: 'Πλήρης Διαχείριση από 15%, Ψηφιακή Διαχείριση €149/μήνα ανά ακίνητο και Συμμόρφωση (ΑΜΑ, ΑΑΔΕ, ΤΑΚΚ, αποδείξεις) από €19. Υπολογίστε δωρεάν τα έσοδα του ακινήτου σας.' },
        en: { title: 'Services & Pricing', description: 'Full Management from 15%, Digital Management €149 per listing per month, and Greek compliance (AMA, AADE, ΤΑΚΚ, receipts) from €19. Get a free revenue estimate.' },
        ru: { title: 'Услуги и цены', description: 'Полное управление от 15%, цифровое управление €149 за объект в месяц и соответствие закону (AMA, AADE, ΤΑΚΚ, чеки) от €19. Бесплатная оценка дохода.' },
        tr: { title: 'Hizmetler ve Fiyatlar', description: 'Tam Yönetim %15’ten başlayan oranlarla, Dijital Yönetim mülk başına aylık €149 ve Yunan mevzuatına uyumluluk (AMA, AADE, ΤΑΚΚ, makbuzlar) €19’dan başlayan fiyatlarla.' },
        bg: { title: 'Услуги и цени', description: 'Пълно управление от 15%, дигитално управление €149 на имот на месец и съответствие (AMA, AADE, ΤΑΚΚ, бележки) от €19. Безплатна оценка на приходите.' },
        he: { title: 'שירותים ומחירים', description: 'ניהול מלא החל מ-15%, ניהול דיגיטלי €149 לנכס לחודש, וציות לחוק היווני (AMA, AADE, ΤΑΚΚ, קבלות) החל מ-€19. הערכת הכנסות חינם.' },
    },
    digital: {
        el: { title: 'Ψηφιακή Διαχείριση Ακινήτου', description: 'Απομακρυσμένη διαχείριση με δυναμική τιμολόγηση, επικοινωνία 24/7 με επισκέπτες, διαχείριση κρατήσεων και αναφορές απόδοσης, με σταθερή χρέωση €149 ανά ακίνητο τον μήνα.' },
        en: { title: 'Digital Property Management', description: 'Remote property management with dynamic pricing, 24/7 guest communication, booking management and performance reporting, for a flat €149 per listing per month.' },
        ru: { title: 'Цифровое управление недвижимостью', description: 'Удалённое управление: динамические цены, связь с гостями 24/7, управление бронированиями и отчёты за фиксированные €149 за объект в месяц.' },
        tr: { title: 'Dijital Mülk Yönetimi', description: 'Dinamik fiyatlandırma, 7/24 misafir iletişimi, rezervasyon yönetimi ve performans raporlarıyla uzaktan mülk yönetimi; mülk başına aylık sabit €149.' },
        bg: { title: 'Дигитално управление на имоти', description: 'Дистанционно управление с динамични цени, комуникация с гости 24/7, управление на резервации и отчети срещу фиксирани €149 на имот на месец.' },
        he: { title: 'ניהול נכסים דיגיטלי', description: 'ניהול מרחוק עם תמחור דינמי, תקשורת עם אורחים 24/7, ניהול הזמנות ודוחות ביצועים, בתשלום קבוע של €149 לנכס לחודש.' },
    },
    management: {
        el: { title: 'Πλήρης Διαχείριση Ακινήτου', description: 'Ολοκληρωμένη διαχείριση βραχυχρόνιας μίσθωσης: καθαρισμός, επικοινωνία με επισκέπτες, δυναμική τιμολόγηση, συντήρηση και βελτιστοποίηση εσόδων. Εμείς αναλαμβάνουμε τα πάντα.' },
        en: { title: 'Full Property Management in Greece', description: 'End-to-end short-term rental management: cleaning, guest communication, dynamic pricing, maintenance and revenue optimization. We handle everything.' },
        ru: { title: 'Полное управление недвижимостью', description: 'Комплексное управление посуточной арендой: уборка, общение с гостями, динамические цены, обслуживание и рост доходов. Мы берём всё на себя.' },
        tr: { title: 'Tam Mülk Yönetimi', description: 'Uçtan uca kısa dönem kiralama yönetimi: temizlik, misafir iletişimi, dinamik fiyatlandırma, bakım ve gelir optimizasyonu. Her şeyi biz hallederiz.' },
        bg: { title: 'Пълно управление на имоти', description: 'Цялостно управление на краткосрочни наеми: почистване, комуникация с гости, динамични цени, поддръжка и повишаване на приходите.' },
        he: { title: 'ניהול נכסים מלא', description: 'ניהול מקצה לקצה של השכרה לטווח קצר: ניקיון, תקשורת עם אורחים, תמחור דינמי, תחזוקה ושיפור הכנסות. אנחנו מטפלים בהכול.' },
    },
    portfolio: {
        el: { title: 'Επιλεγμένα Ακίνητα', description: 'Δείτε τα ακίνητα βραχυχρόνιας μίσθωσης που διαχειρίζεται η Homevision στη Θεσσαλονίκη.' },
        en: { title: 'Our Properties', description: 'Explore our curated portfolio of premium short-term rental properties in Thessaloniki.' },
        ru: { title: 'Портфолио', description: 'Объекты посуточной аренды под управлением Homevision в Салониках.' },
        tr: { title: 'Portföy', description: 'Homevision’ın Selanik’te yönettiği seçkin kısa dönem kiralık mülkleri keşfedin.' },
        bg: { title: 'Портфолио', description: 'Разгледайте имотите за краткосрочен наем, които Homevision управлява в Солун.' },
        he: { title: 'תיק נכסים', description: 'הנכסים להשכרה לטווח קצר ש-Homevision מנהלת בסלוניקי.' },
    },
    contact: {
        el: { title: 'Επικοινωνία', description: 'Επικοινωνήστε με τη Homevision. Δωρεάν αξιολόγηση ακινήτου χωρίς δέσμευση, απάντηση εντός 24 ωρών.' },
        en: { title: 'Contact Us', description: 'Get in touch with Homevision. Free property assessment, no commitment required. Response within 24 hours.' },
        ru: { title: 'Контакты', description: 'Свяжитесь с Homevision. Бесплатная оценка объекта без обязательств, ответ в течение 24 часов.' },
        tr: { title: 'İletişim', description: 'Homevision ile iletişime geçin. Taahhütsüz ücretsiz mülk değerlendirmesi, 24 saat içinde yanıt.' },
        bg: { title: 'Контакт', description: 'Свържете се с Homevision. Безплатна оценка на имота без ангажимент, отговор до 24 часа.' },
        he: { title: 'צור קשר', description: 'צרו קשר עם Homevision. הערכת נכס חינם וללא התחייבות, מענה תוך 24 שעות.' },
    },
    journal: {
        el: { title: 'Journal: Νέα & Συμβουλές', description: 'Συμβουλές, τάσεις αγοράς και νέα για ιδιοκτήτες ακινήτων βραχυχρόνιας μίσθωσης στην Ελλάδα.' },
        en: { title: 'Journal: Hospitality Insights', description: 'Expert insights, market trends and actionable tips for short-term rental owners in Greece.' },
        ru: { title: 'Журнал', description: 'Советы, тренды рынка и новости для владельцев посуточной аренды в Греции.' },
        tr: { title: 'Dergi', description: 'Yunanistan’daki kısa dönem kiralama sahipleri için içgörüler, pazar trendleri ve ipuçları.' },
        bg: { title: 'Журнал', description: 'Съвети, пазарни тенденции и новини за собственици на краткосрочни наеми в Гърция.' },
        he: { title: 'יומן', description: 'תובנות, מגמות שוק וטיפים לבעלי נכסים להשכרה לטווח קצר ביוון.' },
    },
    properties: {
        el: { title: 'Ακίνητα | Κράτηση Απευθείας', description: 'Κλείστε απευθείας διαμερίσματα και κατοικίες διακοπών στη Θεσσαλονίκη με την καλύτερη τιμή, χωρίς προμήθειες πλατφορμών.' },
        en: { title: 'Properties | Book Direct', description: 'Browse and book premium vacation rentals in Thessaloniki. Best rate guaranteed when you book direct with Homevision.' },
        ru: { title: 'Апартаменты | Прямое бронирование', description: 'Бронируйте апартаменты в Салониках напрямую по лучшей цене, без комиссий платформ.' },
        tr: { title: 'Mülkler | Doğrudan Rezervasyon', description: 'Selanik’teki tatil evlerini en iyi fiyatla, platform komisyonu olmadan doğrudan rezerve edin.' },
        bg: { title: 'Имоти | Директна резервация', description: 'Резервирайте апартаменти в Солун директно на най-добра цена, без комисионни на платформи.' },
        he: { title: 'נכסים | הזמנה ישירה', description: 'הזמינו דירות נופש בסלוניקי ישירות במחיר הטוב ביותר, ללא עמלות פלטפורמה.' },
    },
    privacy: {
        el: { title: 'Πολιτική Απορρήτου', description: 'Πολιτική Απορρήτου και προστασία δεδομένων της Homevision.' },
        en: { title: 'Privacy Policy', description: 'Privacy Policy and data protection for Homevision property management.' },
        ru: { title: 'Политика конфиденциальности', description: 'Политика конфиденциальности и защита данных Homevision.' },
        tr: { title: 'Gizlilik Politikası', description: 'Homevision gizlilik politikası ve veri koruma.' },
        bg: { title: 'Политика за поверителност', description: 'Политика за поверителност и защита на данните на Homevision.' },
        he: { title: 'מדיניות פרטיות', description: 'מדיניות הפרטיות והגנת המידע של Homevision.' },
    },
    terms: {
        el: { title: 'Όροι Χρήσης', description: 'Όροι Χρήσης και παροχής υπηρεσιών της Homevision.' },
        en: { title: 'Terms of Service', description: 'Terms of Service for Homevision property management services.' },
        ru: { title: 'Условия использования', description: 'Условия использования и предоставления услуг Homevision.' },
        tr: { title: 'Kullanım Koşulları', description: 'Homevision hizmet ve kullanım koşulları.' },
        bg: { title: 'Условия за ползване', description: 'Условия за ползване на услугите на Homevision.' },
        he: { title: 'תנאי שימוש', description: 'תנאי השימוש והשירות של Homevision.' },
    },
};

function toLocale(lang: string): Locale {
    return (i18n.locales as readonly string[]).includes(lang) ? (lang as Locale) : i18n.defaultLocale;
}

export function ogLocale(lang: string): string {
    return OG_LOCALE[toLocale(lang)];
}

/** Localized title, description, canonical, hreflang and share card for a page. */
export function pageMetadata(key: PageKey, lang: string): Metadata {
    const locale = toLocale(lang);
    const { title, description } = COPY[key][locale];
    const alternates = getAlternates(PATHS[key], locale);

    return {
        title: key === 'home' ? { absolute: title } : title,
        description,
        alternates,
        openGraph: {
            title: key === 'home' ? title : `${title} | Homevision`,
            description,
            url: alternates.canonical,
            siteName: 'Homevision',
            locale: OG_LOCALE[locale],
            type: 'website',
            images: [OG_IMAGE],
        },
        twitter: {
            card: 'summary_large_image',
            images: [OG_IMAGE.url],
        },
    };
}
