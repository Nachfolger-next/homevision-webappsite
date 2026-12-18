/** Run against a local next start, e.g. node scripts/check-legacy-booking.mjs http://127.0.0.1:3000 */
import assert from 'node:assert/strict';
const origin = process.argv[2] || 'http://127.0.0.1:3000';
const fetchPath = path => fetch(new URL(path, origin), {
    headers: { 'Accept-Language': 'en' }, redirect: 'manual'
});

const sitemap = await fetchPath('/sitemap_index.xml');
assert.equal(sitemap.status, 308);
assert.equal(new URL(sitemap.headers.get('location'), origin).pathname, '/sitemap.xml');

const slug = 'heart-of-ladadika-ac-smart-tv-self-check-in-383939';
for (const path of ['/listings/383939', '/el/listings/383939', '/el/properties/383939']) {
    const res = await fetchPath(path + '?start=2027-01-11&end=2027-01-13&numberOfGuests=1&googleVR=1&utm_source=google&total=157.09&taxes=59.65');
    const locale = path.startsWith('/el/') ? 'el' : 'en';
    assert.equal(res.status, locale === 'el' ? 308 : 307);
    const dest = new URL(res.headers.get('location'), origin);
    assert.equal(dest.pathname, '/' + locale + '/properties/' + slug);
    assert.deepEqual(Object.fromEntries(dest.searchParams), {
        googleVR: '1', utm_source: 'google', checkIn: '2027-01-11', checkOut: '2027-01-13', guests: '1'
    });
    assert.equal((await fetchPath(dest.pathname + dest.search)).status, 200);
}
for (const id of [435161, 257825, 349175, 328211, 226995, 454982, 359720, 378435, 359722, 359724]) {
    const res = await fetchPath('/listings/' + id);
    assert.equal(res.status, 404, String(id));
    assert.match(await res.text(), /href="\/en\/properties"/);
}
assert.equal((await fetchPath('/el/properties/homevision-nido-blu-349175')).status, 404);
assert.equal((await fetchPath('/el/properties/-504325')).status, 200);
console.log('Verified legacy sitemap, date and attribution mapping, retired IDs and active paths.');
