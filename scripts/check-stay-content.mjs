// Run from the repo root after a build with the full inventory.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
const read = file => readFileSync(file, 'utf8');
const descriptions = JSON.parse(read('src/lib/stay-descriptions.json'));
const covers = JSON.parse(read('src/lib/stay-covers.json'));
const languages = ['el', 'en', 'ru', 'tr', 'bg', 'he'];
const escape = text => text.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')
    .replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const seen = new Set();
for (const lang of languages) {
    const dir = '.next/server/app/' + lang + '/properties';
    const catalog = read(dir + '.html').split('<script>self.__next_f')[0];
    const files = readdirSync(dir);
    assert.equal(catalog.match(/<a [^>]*href="[^"]*\/properties\//g)?.length, Object.keys(descriptions).length, "Expect one card per stay in " + lang);
    for (const [id, { copy }] of Object.entries(descriptions)) {
        const path = files.find(f => f.endsWith('-' + id + '.html'));
        assert(path, 'Review missing or retired stay ' + id);
        const html = read(dir + '/' + path).split('<script>self.__next_f')[0];
        const description = copy[lang];
        assert(description?.includes('\n\n') && !seen.has(description), path);
        seen.add(description);
        assert(html.includes(escape(description)), 'Review changed description for ' + lang + '/' + id);
        const rental = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map(match => JSON.parse(match[1])).find(schema => schema['@type'] === 'VacationRental');
        const cover = covers[rental.image[0]];
        assert(cover?.startsWith('/stay-covers/' + id + '-'), 'Refresh cover for ' + id);
        assert(statSync('public' + cover).size < 160000, cover);
        assert(html.includes('src="' + cover + '"') && catalog.includes('src="' + cover + '"'), cover);
    }
    const management = read('.next/server/app/' + lang + '/management.html');
    assert(management.includes('poster="/management-poster.webp"'));
    assert(!management.includes('src="/management-wide.mp4"'));
}
console.log('Verified', seen.size, 'different descriptions, matching cover images and poster markup');
