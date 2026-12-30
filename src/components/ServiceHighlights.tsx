import type { Locale } from '@/i18n-config';
import { CalendarDays, MessagesSquare, Wrench } from 'lucide-react';

const services: Record<Locale, [string, string, string]> = {
    el: ['Διαχείριση τιμών και κρατήσεων', 'Επικοινωνία με επισκέπτες', 'Συντονισμός καθαρισμού και συντήρησης'],
    en: ['Pricing and reservation management', 'Guest communication', 'Cleaning and maintenance coordination'],
    de: ['Preis- und Buchungsmanagement', 'Gästekommunikation', 'Koordination von Reinigung und Instandhaltung'],
    ru: ['Управление ценами и бронированиями', 'Общение с гостями', 'Организация уборки и технического обслуживания'],
    tr: ['Fiyat ve rezervasyon yönetimi', 'Misafirlerle iletişim', 'Temizlik ve bakım koordinasyonu'],
    bg: ['Управление на цени и резервации', 'Комуникация с гости', 'Организация на почистването и поддръжката'],
    he: ['ניהול מחירים והזמנות', 'תקשורת עם האורחים', 'תיאום ניקיון ותחזוקה'],
};

const icons = [CalendarDays, MessagesSquare, Wrench];

export default function ServiceHighlights({ lang }: { lang: Locale }) {
    const labels = services[lang] ?? services.en;
    return (
        <ul className="grid gap-7 md:grid-cols-3 text-center">
            {icons.map((Icon, index) => (
                <li key={labels[index]} className="flex flex-col items-center gap-3">
                    <Icon aria-hidden="true" size={26} strokeWidth={1.5} className="text-[var(--color-accent-dark)]" />
                    <span className="font-serif text-xl leading-snug text-[var(--color-text)]">
                        {labels[index]}
                    </span>
                </li>
            ))}
        </ul>
    );
}
