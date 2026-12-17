/** Run after next build with a populated Hostaway catalog. No network or credentials needed. */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = '.next/server/app';
const locales = ['el', 'en', 'ru', 'tr', 'bg', 'he'];
const sitemap = readFileSync(join(root, 'sitemap.xml.body'), 'utf8');
const inventory = new Map();
for (const lang of locales) {
    const directory = join(root, lang, 'properties');
    const files = readdirSync(directory).filter(name => name.endsWith('.html'));
    assert(files.length, 'Empty catalog in ' + lang);
    assert(sitemap.includes('/' + lang + '/properties</loc>'), 'Missing catalog ' + lang);
    for (const file of files) {
        const path = '/' + lang + '/properties/' + file.slice(0, -5);
        const html = readFileSync(join(directory, file), 'utf8');
        assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
        assert.match(html, /<img /, path);
        assert.match(html, /<a [^>]*href=/, path);
        assert(!html.includes('null:00'), path);
        assert(sitemap.includes(path + '</loc>'), path);
        const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map(match => JSON.parse(match[1]));
        const rental = schemas.find(item => item['@type'] === 'VacationRental');
        assert(rental?.identifier, path);
        assert(rental.containsPlace.occupancy.value > 0, path);
        assert(rental.url.endsWith(path), path);
        assert(html.includes('rel="canonical" href="' + rental.url + '"'), path);
        const versions = inventory.get(rental.identifier) ?? new Map();
        assert(!versions.has(lang), 'Duplicate ID at ' + path);
        versions.set(lang, rental.description);
        inventory.set(rental.identifier, versions);
    }
}
for (const [id, versions] of inventory) {
    assert.equal(versions.size, locales.length, id);
    assert.equal(new Set(versions.values()).size, locales.length, 'Repeated summaries for ' + id);
}
console.log('Verified', inventory.size, 'rentals across', locales.length, 'locales');
