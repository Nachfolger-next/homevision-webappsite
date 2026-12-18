import covers from './stay-covers.json';

// A new or reordered Hostaway photo must never show a previous cover.
const bySource = new Map(Object.entries(covers));
export function coverUrl(original: string): string {
    return bySource.get(original) ?? original;
}
