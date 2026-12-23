// Network-free regression check of the actual form handlers and GA consent guard.
// Run with Node 22.13+ (node:module stripTypeScriptTypes). No real API/GA calls.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const ga = read('src/components/GoogleAnalytics.tsx');
const consent = ga.match(/function consentSnapshot\(\): boolean \{[\s\S]*?\n\}/)?.[0];
const event = ga.match(/export function trackEvent\([\s\S]*?\n\}/)?.[0]?.replace('export ', '');
assert.ok(consent && event);
const forms = [
  { path: 'src/components/ContactForm.tsx', handler: 'handleSubmit', endpoint: '/api/contact' },
  { path: 'src/components/RevenueCalculator.tsx', handler: 'handleSubmit', endpoint: '/api/leads' },
  { path: 'src/components/booking/PropertyDetailClient.tsx', handler: 'handleBookingSubmit', endpoint: '/api/hostaway/reservation' },
];
let checks = 0;
for (const form of forms) {
  const source = read(form.path);
  const handler = source.slice(source.indexOf('    const ' + form.handler + ' = async')).match(/^    const [\s\S]*?\n    \};/)?.[0];
  assert.ok(handler, form.path);
  for (const consentValue of ['accepted', 'rejected', null]) {
    for (const outcome of ['success', 'false', 'http-error', 'network-error']) {
      for (const owner of (form.endpoint === '/api/hostaway/reservation' ? [true] : [true, false])) {
        const events = [], requests = [];
        const values = {
          window: { gtag: (...args) => events.push(args) },
          localStorage: { getItem: () => consentValue },
          console: { error() {} },
          fetch: async (url, opts) => {
            requests.push({ url, opts });
            if (outcome === 'network-error') throw Error('mock network failure');
            return { ok: outcome !== 'http-error', json: async () => ({ success: outcome === 'success' || outcome === 'http-error', data: { reservationId: 'mock' } }) };
          },
          setTimeout: fn => fn(),
          formData: { name: 'Test', email: 'test@example.invalid', phone: '', message: 'Test details', region: 'Τούμπα', propertyStatus: 'Αλλαγή εταιρείας διαχείρισης' },
          lang: 'el',
          status: 'idle', intent: owner ? 'owner' : 'general', isOwner: owner,
          name: 'Test', email: 'test@example.invalid', phone: '', wantsAnalysis: owner,
          address: '', bedrooms: 1, finish: '', seaView: false, pool: false, revenue: {}, submitting: false,
          property: { id: 123, price: 100 }, bookingParams: { checkIn: '', checkOut: '', guests: 2 },
          pricingData: null,
        };
        for (const fn of ['setStatus', 'setFormData', 'setSubmitting', 'setSubmitError', 'setWantsAnalysisFinal', 'setUnlocked', 'setSubmitted', 'setBookingLoading', 'setBookingSuccess', 'setConfirmationId']) values[fn] = () => {};
        const ctx = vm.createContext(values);
        vm.runInContext(stripTypeScriptTypes(consent + '\n' + event + '\n' + handler + '\nthis.runHandler = ' + form.handler), ctx);
        await ctx.runHandler(form.endpoint === '/api/hostaway/reservation' ? {} : { preventDefault() {} });
        assert.equal(requests.length, 1);
        assert.equal(requests[0].url, form.endpoint);
        assert.equal(requests[0].opts.method, 'POST');
        if (form.endpoint === '/api/contact') {
            const payload = JSON.parse(requests[0].opts.body);
            assert.equal(payload.intent, owner ? 'owner' : 'general');
            assert.equal(payload.message, owner ? 'Περιοχή: Τούμπα\nΚατάσταση: Αλλαγή εταιρείας διαχείρισης\nTest details' : 'Test details');
            assert.equal(Object.hasOwn(payload, 'region'), false);
            assert.equal(Object.hasOwn(payload, 'propertyStatus'), false);
        }
        const expected = consentValue === 'accepted' && outcome === 'success'
          ? form.endpoint === '/api/contact' ? ['contact_submit', ...(owner ? ['owner_lead_submit'] : [])]
            : form.endpoint === '/api/leads' ? ['lead_submit', ...(owner ? ['owner_lead_submit'] : [])]
            : ['generate_lead', 'booking_request_submit']
          : [];
        assert.deepEqual(events.map(x => x[1]), expected, JSON.stringify({ form, consentValue, outcome, owner }));
        assert.ok(events.every(e => e[0] === 'event'));
        checks++;
      }
    }
  }
}
console.log(`${checks} mocked form/consent checks passed; no production requests or GA events sent.`);
