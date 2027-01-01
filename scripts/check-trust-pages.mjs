// Run with Node 20+ against production, or set TRUST_ORIGIN for a local build.
// Read-only HTML checks. Never submits a form or executes analytics scripts.
import assert from 'node:assert/strict';

const site = 'https://www.homevision.gr';
const origins = process.env.TRUST_ORIGIN
  ? [new URL(process.env.TRUST_ORIGIN).origin]
  : [site, 'https://booking.homevision.gr'];
const failures = [];
let tested = 0;
for (const origin of origins) {
  for (const lang of ['el', 'en', 'de', 'tr', 'ru', 'bg', 'he']) {
    const pages = origin === 'https://booking.homevision.gr' ? ['about', 'contact'] : ['about', 'contact', ''];
    for (const page of pages) {
      const path = '/' + lang + (page ? '/' + page : '');
      const url = origin + path;
      tested++;
      try {
        const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(25000) });
        assert.equal(response.status, 200);
        const html = await response.text();
        const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)]
          .map(m => m[0].match(/href="([^"]+)"/)?.[1]);
        assert.deepEqual(canonical, [site + path]);
        const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
          .map(m => JSON.parse(m[1]));
        const org = schemas.find(x => x['@type'] === 'LocalBusiness');
        assert.ok(org?.sameAs?.includes('https://www.facebook.com/profile.php?id=100092461160837'), 'Missing Facebook');
        assert.ok(!org.geo, 'Unexpected company map pin');
        assert.deepEqual(org.areaServed.map(x => x.name).sort(), ['Chalkidiki', 'Peraia', 'Thessaloniki']);
        const visible = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, '');
        if (!page) {
          const caption = html.match(/<p\b[^>]*data-owner-dashboard-example="([^"]+)"[^>]*>([^<]+)<\/p>/);
          assert.equal(caption?.[1], lang, 'Missing localized sample dashboard notice');
          assert.ok(caption[2].trim().length > 0, 'Empty dashboard notice');
        }
        if (page === 'about') {
          const about = schemas.find(x => x['@type'] === 'AboutPage');
          assert.equal(about?.url, canonical[0]);
          assert.equal(about.inLanguage, lang);
          assert.equal(about.publisher['@id'], org['@id']);
          assert.ok(about.name && about.description, 'Missing About copy');
        }
        if (page === 'contact') {
          assert.ok(!html.includes('google.com/maps/embed'), 'Unexpected contact map');
        } else {
          assert.ok(!/(?:50\+|3[,. ]?000\+|4[.,]8★|0[.,]0★|95%)/.test(visible), 'Check performance claims');
        }
      } catch (e) {
        failures.push(url + ' ' + e.message);
      }
    }
  }
}
console.log((tested - failures.length) + '/' + tested + ' trust page checks passed');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
}
