import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const descriptions = JSON.parse(read('src/lib/stay-descriptions.json'));
const source = read('src/lib/stay-collections.ts').replace(/^import .*;\n/gm,'').replace(/\bexport /g,'');
const context = vm.createContext({ descriptions });
vm.runInContext(stripTypeScriptTypes(source + '\nthis.test = { collectionPaths, collectionStays, parkingStay, stayCollectionCopy };'), context);
const { collectionPaths, collectionStays, parkingStay, stayCollectionCopy } = context.test;
const locales = ['el','en','ru','tr','bg','he','de'];
assert.equal(Object.keys(stayCollectionCopy).length, locales.length);
for (const lang of locales) {
    const listings = Object.entries(descriptions).map(([id, entry]) => ({
        id: Number(id), personCapacity: entry.guests, bedroomsNumber: entry.bedrooms, description: entry.copy[lang]
    }));
    for (const kind of Object.keys(collectionPaths)) {
        const selected = collectionStays(listings, kind, lang);
        assert.equal(selected.length, kind === 'family' ? 7 : 9);
        assert.equal(new Set(selected.map(p => p.id)).size, selected.length);
        assert.ok(Object.values(stayCollectionCopy[lang][kind]).every(v => typeof v === 'string' && v.length > 10));
        assert.equal(collectionStays([], kind, lang).length, 0);
        const first = selected[0];
        assert.equal(collectionStays(listings.filter(p => p.id !== first.id), kind, lang).length, selected.length - 1);
        assert.equal(collectionStays(listings.map(p => p.id === first.id ? {...p, description: 'changed'} : p), kind, lang).length, selected.length - 1);
        assert.equal(collectionStays(listings.map(p => p.id === first.id ? {...p, personCapacity: p.personCapacity + 1} : p), kind, lang).length, selected.length - 1);
    }
    assert.equal(parkingStay(listings, lang).id, 605605);
    assert.equal(parkingStay(listings.filter(p => p.id !== 605605), lang), undefined);
}
console.log('7 locales: 7 family and 9 centre candidates; missing/stale/capacity exclusions and parking checks passed.');
