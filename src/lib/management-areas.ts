import type { Locale } from '@/i18n-config';

// Full-service management only. Rental listings and Remotehostly have separate coverage.
export const managementAreas = [
    { type: 'City', label: { el: 'Θεσσαλονίκη', en: 'Thessaloniki', de: 'Thessaloniki', ru: 'Салоники', tr: 'Selanik', bg: 'Солун', he: 'סלוניקי' } },
    { type: 'City', label: { el: 'Περαία', en: 'Peraia', de: 'Peraia', ru: 'Перея', tr: 'Peraia', bg: 'Перея', he: 'פראיה' } },
    { type: 'AdministrativeArea', label: { el: 'Χαλκιδική', en: 'Chalkidiki', de: 'Chalkidiki', ru: 'Халкидики', tr: 'Halkidiki', bg: 'Халкидики', he: 'חלקידיקי' } },
] as const;

export function managementAreaNames(lang: Locale) {
    return managementAreas.map(({ label }) => label[lang] || label.en).join(' • ');
}

export function managementAreaSchema(lang: Locale = 'en') {
    return managementAreas.map(({ type, label }) => ({ '@type': type, name: label[lang] }));
}
