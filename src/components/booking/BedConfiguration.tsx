'use client';

import { BedDouble, Baby, Sofa } from 'lucide-react';
import { t, Dictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';

interface BedType {
    id: number;
    name: string;
    quantity: number;
}

interface BedConfigurationProps {
    bedTypes: BedType[];
    bedroomsNumber: number;
    dict: Dictionary;
    lang: Locale;
}

// Map the hostaway name roughly to icons
function getBedIcon(name: string) {
    const lower = name.toLowerCase();
    if (lower.includes('crib') || lower.includes('toddler') || lower.includes('baby')) return Baby;
    if (lower.includes('sofa') || lower.includes('futon') || lower.includes('day bed')) return Sofa;
    return BedDouble;
}

// Hostaway lists beds, not room assignments. A sofa bed does not imply
// another bedroom. Keep names for unrecognised inventory intact.
const labels: Record<string, Record<Locale, string>> = {
    'queen bed': { de: "Queensize-Bett", el: 'Κρεβάτι queen size', en: 'Queen bed', ru: 'Кровать queen-size', tr: 'Queen boy yatak', bg: 'Легло queen size', he: 'מיטת קווין' },
    'double bed': { de: "Doppelbett", el: 'Διπλό κρεβάτι', en: 'Double bed', ru: 'Двуспальная кровать', tr: 'Çift kişilik yatak', bg: 'Двойно легло', he: 'מיטה זוגית' },
    'single bed': { de: "Einzelbett", el: 'Μονό κρεβάτι', en: 'Single bed', ru: 'Односпальная кровать', tr: 'Tek kişilik yatak', bg: 'Единично легло', he: 'מיטת יחיד' },
    'full sofa bed': { de: "Schlafsofa f\u00FCr zwei Personen", el: 'Καναπές κρεβάτι (full size)', en: 'Full sofa bed', ru: 'Раскладной диван (full size)', tr: 'Çekyat (full size)', bg: 'Разтегателен диван (full size)', he: 'ספה נפתחת בגודל מלא' },
};

export default function BedConfiguration({ bedTypes, dict, lang }: BedConfigurationProps) {
    if (!bedTypes?.length) return null;
    const counts = new Map<string, number>();
    for (const bed of bedTypes) {
        const name = bed.name.trim();
        counts.set(name, (counts.get(name) ?? 0) + bed.quantity);
    }

    return (
        <section className="py-8">
            <h2 className="font-serif text-xl text-[var(--color-text)] mb-6">
                {t(dict, 'property.whereYouWillSleep', "Where you'll sleep")}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
                {[...counts].map(([name, count]) => {
                    const Icon = getBedIcon(name);
                    return (
                        <li key={name} className="flex items-center gap-3 bg-white border border-[var(--color-neutral-200)] rounded-xl p-4 text-sm">
                            <Icon aria-hidden="true" size={22} strokeWidth={1.5} className="shrink-0" />
                            <bdi dir="ltr">{count} ×</bdi>
                            <span>{labels[name.toLowerCase()]?.[lang] ?? name}</span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

