import { createHash } from 'node:crypto';
import type { Locale } from '../i18n-config';
import type { HostawayListing } from './hostaway-types';
import descriptions from './stay-descriptions.json';

type Entry = {
    sourceHash: string;
    guests: number;
    bedrooms: number;
    copy: Record<Locale, string>;
};
const entries: Record<number, Entry> = descriptions;

// Source is the channel description after directDescription. Prefer new guest
// information over stale translated copy when the upstream listing changes.
export function stayDescription(
    listing: Pick<HostawayListing, 'id' | 'personCapacity' | 'bedroomsNumber'>,
    source: string,
    lang: string,
): string | undefined {
    const entry = entries[listing.id];
    // Keep the pre-existing translation pipeline for new properties.
    if (!entry || !Object.hasOwn(entry.copy, lang)) return undefined;
    const hash = createHash('sha256').update(source.trim().replace(/\s+/g, ' ')).digest('hex');
    if (hash !== entry.sourceHash || listing.personCapacity !== entry.guests ||
        listing.bedroomsNumber !== entry.bedrooms) {
        console.warn('Refresh stay translations for listing', listing.id);
        return source;
    }
    return entry.copy[lang as Locale];
}
