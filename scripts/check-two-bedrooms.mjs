import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = file => readFileSync('.next/server/app/' + file, 'utf8');
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
const site = 'https://www.homevision.gr';
const sitemap = read('sitemap.xml.body');
const route = '/two-bedroom-apartments-thessaloniki';
const titles = new Set();
for (const lang of ['el', 'en', 'ru', 'tr', 'bg', 'he']) {
    const path = lang + route;
    const url = site + '/' + path;
    const html = read(path + '.html');
    const list = schemas(html).find(s => s['@type'] === 'ItemList');
    titles.add(list.name);
    assert(html.includes('rel="canonical" href="' + url + '"'), path);
    assert(sitemap.includes('<loc>' + url + '</loc>'), path);
    assert(read(lang + '/properties.html').includes('href="/' + path + '"'), path);
    assert.equal(html.match(/hrefLang=/gi)?.length, 7);
    const expected = new Set();
    for (const file of readdirSync('.next/server/app/' + lang + '/properties').filter(f => f.endsWith('.html'))) {
        const rental = schemas(read(lang + '/properties/' + file)).find(s => s['@type'] === 'VacationRental');
        if (rental.containsPlace.numberOfBedrooms === 2 &&
            ['thessaloniki', 'panorama', 'θεσσαλονίκη', 'πανόραμα'].includes(rental.address.addressLocality.trim().toLowerCase())) {
            expected.add(rental.url);
        }
    }
    assert.equal(list.numberOfItems, expected.size);
    assert.deepEqual(new Set(list.itemListElement.map(item => item.url)), expected);
    for (const href of expected) assert(html.includes('href="' + href.slice(site.length) + '"'), href);
    const owner = read(lang + '/management.html');
    for (const to of ['digital', 'services', 'contact']) assert(owner.includes('href="/' + lang + '/' + to + '"'));
    console.log(lang, expected.size, 'properties and all owner links verified');
}
assert.equal(titles.size, 6);
