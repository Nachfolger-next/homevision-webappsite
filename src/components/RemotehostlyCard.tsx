import { Check } from 'lucide-react';
import { Locale } from '@/i18n-config';
import { remotehostlyHref } from '@/components/RemotehostlyNote';

const copy: Record<string, {
    badge: string;
    title: string;
    from: string;
    price: string;
    unit: string;
    features: string[];
    cta: string;
}> = {
    de: {
        badge: 'Partnermarke',
        title: 'Digitale Verwaltung durch Remotehostly',
        from: 'ab',
        price: '€129',
        unit: '/ Unterkunft / Monat inkl. MwSt.',
        features: [
            'Gästekommunikation',
            'Preise und Kalender',
            'Buchungen und Bewertungen',
            'Sie organisieren die Reinigung vor Ort, überall in Griechenland',
        ],
        cta: 'Zu Remotehostly',
    },
    el: {
        badge: 'Συνεργαζόμενο brand',
        title: 'Ψηφιακή διαχείριση από Remotehostly',
        from: 'από',
        price: '€129',
        unit: '/ ακίνητο / μήνα με ΦΠΑ',
        features: [
            'Μηνύματα επισκεπτών',
            'Τιμές και ημερολόγιο',
            'Κρατήσεις και κριτικές',
            'Τους καθαρισμούς τους κανονίζετε εσείς, σε όλη την Ελλάδα',
        ],
        cta: 'Δείτε το Remotehostly',
    },
    en: {
        badge: 'Partner brand',
        title: 'Digital management by Remotehostly',
        from: 'from',
        price: '€129',
        unit: '/ property / month incl. VAT',
        features: [
            'Guest messaging',
            'Pricing and calendar',
            'Reservations and reviews',
            'You handle cleaning locally, anywhere in Greece',
        ],
        cta: 'See Remotehostly',
    },
    ru: {
        badge: 'Партнёрский бренд',
        title: 'Цифровое управление от Remotehostly',
        from: 'от',
        price: '€129',
        unit: '/ объект / месяц с НДС',
        features: [
            'Сообщения гостей',
            'Цены и календарь',
            'Бронирования и отзывы',
            'Уборку организуете вы, по всей Греции',
        ],
        cta: 'Смотрите Remotehostly',
    },
    tr: {
        badge: 'İş ortağı marka',
        title: 'Remotehostly’den dijital yönetim',
        from: 'başlangıç',
        price: '€129',
        unit: '/ mülk / ay KDV dahil',
        features: [
            'Misafir mesajları',
            'Fiyatlandırma ve takvim',
            'Rezervasyonlar ve yorumlar',
            'Temizliği siz ayarlarsınız, Yunanistan’ın her yerinde',
        ],
        cta: 'Remotehostly’ye bakın',
    },
    bg: {
        badge: 'Партньорска марка',
        title: 'Дигитално управление от Remotehostly',
        from: 'от',
        price: '€129',
        unit: '/ имот / месец с ДДС',
        features: [
            'Съобщения от гости',
            'Цени и календар',
            'Резервации и отзиви',
            'Почистването организирате вие, в цяла Гърция',
        ],
        cta: 'Вижте Remotehostly',
    },
    he: {
        badge: 'מותג שותף',
        title: 'ניהול דיגיטלי מ-Remotehostly',
        from: 'החל מ-',
        price: '€129',
        unit: '/ נכס / חודש כולל מע״מ',
        features: [
            'הודעות אורחים',
            'תמחור ויומן',
            'הזמנות וביקורות',
            'את הניקיון אתם מסדרים, בכל רחבי יוון',
        ],
        cta: 'ראו את Remotehostly',
    },
};

export default function RemotehostlyCard({ lang }: { lang: Locale | string }) {
    const localized = copy[lang] || copy.en;

    return (
        <div className="h-full bg-[var(--color-neutral-100)] rounded-2xl p-8 md:p-10 border border-[var(--color-neutral-300)] shadow-sm flex flex-col">
            <span className="self-start mb-4 bg-white text-[var(--color-neutral-600)] text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 rounded-full border border-[var(--color-neutral-200)]">
                {localized.badge}
            </span>
            <h3 className="text-2xl font-serif mb-4 tracking-[-0.02em]">
                {localized.title}
            </h3>
            <div className="mb-6">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[var(--color-neutral-500)] mb-1">
                    {localized.from}
                </span>
                <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1">
                    <span className="text-4xl font-serif text-[var(--color-text)]">{localized.price}</span>
                    <span className="text-sm text-[var(--color-neutral-500)]">{localized.unit}</span>
                </div>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
                {localized.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                        <div className="bg-white p-0.5 rounded-full text-[var(--color-neutral-600)] mt-0.5 flex-shrink-0 border border-[var(--color-neutral-200)]">
                            <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-sm text-[var(--color-neutral-600)]">
                            {feature}
                        </span>
                    </li>
                ))}
            </ul>
            <a
                href={remotehostlyHref(lang)}
                className="block text-center mt-auto py-3.5 rounded-full text-xs uppercase tracking-[0.15em] font-bold border border-[var(--color-neutral-400)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all"
            >
                {localized.cta}
            </a>
        </div>
    );
}
