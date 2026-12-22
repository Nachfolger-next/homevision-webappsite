import { Locale } from '@/i18n-config';

const copy: Record<string, { text: string; cta: string }> = {
    de: {
        text: 'Möchten Sie nur die digitale Verwaltung (Nachrichten, Preise, Buchungen) abgeben und die Reinigung selbst organisieren?',
        cta: 'Entdecken Sie Remotehostly, ab 129 € pro Monat und Unterkunft (inkl. MwSt.).',
    },
    el: {
        text: 'Θέλετε μόνο ψηφιακή διαχείριση (μηνύματα, τιμές, κρατήσεις) και τους καθαρισμούς τους κανονίζετε εσείς;',
        cta: 'Δείτε το Remotehostly, από €129/μήνα ανά ακίνητο (με ΦΠΑ).',
    },
    en: {
        text: 'Want digital-only management (messages, pricing, bookings) while you arrange the cleaning?',
        cta: 'See Remotehostly, from €129/month per property (incl. VAT).',
    },
    ru: {
        text: 'Нужно только цифровое управление (сообщения, цены, бронирования), а уборку организуете вы?',
        cta: 'Смотрите Remotehostly, от €129 в месяц за объект (с НДС).',
    },
    tr: {
        text: 'Yalnızca dijital yönetim mi istiyorsunuz (mesajlar, fiyatlar, rezervasyonlar) ve temizliği siz mi ayarlıyorsunuz?',
        cta: 'Remotehostly’ye bakın, mülk başına aylık €129’dan başlayan fiyatlarla (KDV dahil).',
    },
    bg: {
        text: 'Искате само дигитално управление (съобщения, цени, резервации), а почистването организирате вие?',
        cta: 'Вижте Remotehostly, от €129/месец на имот (с ДДС).',
    },
    he: {
        text: 'רוצים רק ניהול דיגיטלי (הודעות, מחירים, הזמנות) ואת הניקיון אתם מסדרים?',
        cta: 'ראו את Remotehostly, החל מ-€129 לחודש לנכס (כולל מע״מ).',
    },
};

export function remotehostlyHref(lang: string) {
    return lang === 'el' ? 'https://remotehostly.com/?lang=el' : 'https://remotehostly.com';
}

export default function RemotehostlyNote({ lang, className = '' }: { lang: Locale | string; className?: string }) {
    const localized = copy[lang] || copy.en;

    return (
        <aside className={`rounded-2xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-light)] px-5 py-4 md:px-6 md:py-5 ${className}`.trim()}>
            <p className="text-sm md:text-base text-[var(--color-text)] leading-relaxed">
                {localized.text}{' '}
                <a
                    href={remotehostlyHref(lang)}
                    className="font-medium text-[var(--color-accent-dark)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                >
                    {localized.cta}
                </a>
            </p>
        </aside>
    );
}
