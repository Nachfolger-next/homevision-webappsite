import { Locale } from '@/i18n-config';

const copy: Record<string, { text: string; cta: string }> = {
    el: {
        text: 'Θέλετε μόνο απομακρυσμένη διαχείριση εκτός Θεσσαλονίκης;',
        cta: 'Δείτε το Remotehostly',
    },
    en: {
        text: 'Want remote-only management outside Thessaloniki?',
        cta: 'See Remotehostly',
    },
    ru: {
        text: 'Нужно только удалённое управление вне Салоник?',
        cta: 'Смотрите Remotehostly',
    },
    tr: {
        text: 'Selanik dışında yalnızca uzaktan yönetim mi istiyorsunuz?',
        cta: 'Remotehostly’ye bakın',
    },
    bg: {
        text: 'Искате само дистанционно управление извън Солун?',
        cta: 'Вижте Remotehostly',
    },
    he: {
        text: 'רוצים רק ניהול מרחוק מחוץ לסלוניקי?',
        cta: 'ראו את Remotehostly',
    },
};

export function remotehostlyHref(lang: string) {
    return lang === 'el' ? 'https://remotehostly.com/?lang=el' : 'https://remotehostly.com';
}

export default function RemotehostlyNote({ lang, className = '' }: { lang: Locale | string; className?: string }) {
    const localized = copy[lang] || copy.en;

    return (
        <p className={`text-sm text-[var(--color-neutral-500)] leading-relaxed ${className}`.trim()}>
            {localized.text}{' '}
            <a
                href={remotehostlyHref(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-dark)]"
            >
                {localized.cta}
            </a>
        </p>
    );
}
