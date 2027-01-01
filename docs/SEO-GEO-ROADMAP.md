# Homevision — SEO & GEO roadmap

Last updated: 2027-01-01 (Europe/Athens). This is the project's single source of truth; update it after each release and measurement cycle. Git history/PRs are the implementation record. No ranking or booking guarantees.

## Business outcomes

1. **Direct guest demand** — attract travellers searching for a suitable Thessaloniki apartment, including AI-assisted searches, and turn them into qualified direct booking requests and completed bookings.
2. **Greek owner demand** — attract owners looking for professional short-term rental management in Thessaloniki and convert qualified enquiries into management agreements.

The canonical public host is **www.homevision.gr**. **booking.homevision.gr** remains the guest entry point; localized booking pages on both hosts must declare the corresponding www canonical. Do not inflate Google indexing with duplicate host URLs. Maintain seven genuine languages (el, en, ru, tr, bg, he, de).

## Evidence and baseline

Read-only Search Console export finalized through 2026-12-15 (PT), domain property:
- 16 months: 643 clicks, 19,680 impressions. Of 226 clicks with visible queries, 224 branded, two non-branded (417 clicks anonymized; exact overall branded share unknown).
- Last 90 days: 82 clicks, 1,739 impressions; booking host page-filter sum 9 clicks / 403 impressions; property-management visible queries 0 clicks / 27 impressions.
- 25 duplicate/different-canonical URLs, 54 crawled-not-indexed, 167 indexed across domain as of Dec 14 (not all exclusions are errors).
- 6 external linking domains reported by GSC (limited report, not a complete backlink inventory).
- Sitemap submitted Dec 18; GA4 corrected Dec 18. Dec 22 owner reported 10 GA sessions / 22 page views over previous 30 days: includes pre-fix period, not a valid new baseline. CWV field data unavailable; use lab tests until CrUX data exists.

## Release / measurement checklist

| Priority | Workstream | State / evidence | Next action |
|---|---|---|---|
| P0 | Analytics + consent | PR #6; correct G-CRDPXKV9X8 only; no GA before acceptance; history page-view duplication disabled by owner | Start comparable post-fix measurement Dec 18 onward; separate host/organic and consent limitations |
| P0 | Technical indexing | PR #5 and follow-ups; canonical/hreflang, redirects, legacy listings, sitemap. Submitted new www sitemap Dec 18 | Reinspect representative apex/www and cross-language canonical conflicts, Ano Poli 605605, Galerius Arch, Stylish & Serene; verify retired rows return correct status; no repeat sitemap request |
| P0 | Property content | PRs #7–9, #10; 15 properties × 7 languages, more accurate bed/guest/access facts, faster catalog; German released Dec 22 | Monitor Hostaway changes; refresh curated translations when source hash/capacity changes |
| P0 | Lead landing and measurement | PR #13: Greek management/services, owner-intent form, comparison calculator, separate owner_lead_submit and booking_request_submit | Owner confirmed both key events enabled Dec 22; network-free 60 mocked checks passed; first genuine events/CRM records still need reconciliation, do not manufacture conversions |
| P1 | Guest collections | PR #14 merged and Vercel production succeeded Dec 22: family and centre collections in seven languages; verified parking link, 28/28 live pages passed status/canonical/hreflang/H1/ItemList/links, sitemap 212 URLs (14 collection URLs); 7 family and 9 centre listings per locale | Track non-branded queries and actual booking requests; monitor active inventory and Google indexing |
| P1 | Owner commercial intent | Management, services and Greek comparison calculator live; qualitative competitor and owner intent research [Dec 23](SEO-GEO-OWNER-INTENT-2026-12-23.md); PR #15 merged and deployed Dec 23: owner CTA/lead qualification, manager-transition section, 14 Greek FAQ answers in HTML, 60 mocked conversion tests (no live submissions), four production owner page checks passed across both domains; sitemap unchanged at 212 URLs | Track owner queries and genuine conversion quality; no price change or redundant thin pages |
| P1 | Maps and authority | Public identity and citation review Dec 24 below. Company verified in GBP Manager Dec 25. Service-area business, no public office | Review Google Business Profile business details, category, website, legitimate reviews and citation consistency; identify relevant directories/partnerships and acquire genuine links. No fabricated reviews or paid link schemes |
| P2 | GEO | Technical content and structured data support AI retrieval but no AI ranking guarantee | Web retrieval sample below. Repeat by locale and platform monthly. Measure generated answers separately |
| P2 | Conversion and performance | Catalog/image payload reduced by PRs #7–9 | Measure mobile Lighthouse on catalog, listing, management and calculator; investigate UX, funnel friction, accessibility; preserve consent and booking integrity |

## Measurement

Measure the two funnels separately, by channel/host/locale where possible:
- Guests: GSC non-branded accommodation clicks and relevant impressions → GA consenting organic sessions to guest pages → booking_request_submit → actual qualified booking requests and confirmed reservations/revenue in Hostaway.
- Owners: GSC non-branded management clicks/impressions → GA consenting organic visits to management/services → owner_lead_submit → qualified owner leads → meetings → signed agreements.
- Compare exact equal windows, distinguish query anonymization, avoid summing host-filter totals as site-wide unique totals. Analytics are consent-dependent; Hostaway and actual delivered owner enquiries are the operational truth.
- Record weekly after the new baseline stabilizes and review 28-day rolling trends vs previous comparable 28 days; make changes based on actual qualified demand, not impressions alone. Early data may be sparse.
- Guardrails: valid 200 on active canonical pages; real 404/410 for removed listings as appropriate; no duplicate conversions or fabricated analytics events; no unsupported property, fee or availability claims; no bypass of cookie consent. Use source-controlled tests and Vercel success + production smoke checks before marking releases live.

## Communication

Andreas has already provided finalized GSC exports, arrival from 15:00 without cut-off and departure by 11:00, GA4 settings, correct property ID and key event confirmation, and sitemap submission. Do not request them again. Do not request passwords. No action currently required from Andreas; notify him only if a concrete decision, access or information is genuinely blocking progress. Do not send an alert merely because Google has not recrawled yet.

## 2026-12-24 · Authority and discovery

- PR #16 merged on January 1 after the Greek prototype passed preview checks. Keep the optional comparison distinct from a possible listing audit. Review the audit method before integration. A public listing alone does not establish achieved occupancy, income or search rank.
- Live read-only check on www and booking. The sitemap listed 212 URLs. All 24 sampled pages loaded and declared the corresponding www canonical (EL/EN/HE for 605605, 227094 and 465070 plus EL contact, about and management, each on both hosts). This does not resolve Google's canonical selection or index coverage.
- [Contact](https://www.homevision.gr/el/contact), footer and LocalBusiness agree on the phone and address. [Fundamenta](https://www.fundamenta.gr/companies/170587106000) corroborates the street address and apex domain. [Kompass](https://gr.kompass.com/c/homevision-p-c/gr11152721/) corroborates name, postcode and business area. These are citations, not proof of working backlinks. No external edits.
- The contact map embeds Thessaloniki, Greece. Its coordinates are repeated in LocalBusiness without independent verification of the office pin. Match the public company Maps listing before referencing it or using precise coordinates. Accommodation profiles are distinct. Do not create a duplicate.
- [About](https://www.homevision.gr/el/about) shows 50+ managed since 2023 (cumulative), 4.8★ and 3,000+ check-ins on both hosts. TrustBar also targets 95% occupancy. The home page initially renders counter zeros in HTML. No verified source, denominator or reporting window was established for the rating and occupancy. Reconcile or remove unsupported figures before reusing them. Never equate current bookable inventory with cumulative properties.

### Web retrieval baseline · 2026-12-24

First five web results per query from ChatGPT web search, Greece/Thessaloniki business lookup in parallel. Each row lists one representative result. Excludes local cards from the count. One snapshot only, not a Google rank, generated-answer citation rate or personalized recommendation.

| Query | Homevision URL among five | Example source |
| --- | --- | --- |
| εταιρείες διαχείρισης Airbnb Θεσσαλονίκη για ιδιοκτήτες | No | [Welcomebnb](https://welcomebnb.gr/about-us/) |
| πόσο κοστίζει η διαχείριση Airbnb Θεσσαλονίκη προμήθεια | No | [Arcus](https://www.arcusbnb.com/el/about/services-fees) |
| οικογενειακά διαμερίσματα Θεσσαλονίκη κέντρο απευθείας κράτηση | No | [Rooms Thessaloniki](https://rooms-thessaloniki.gr/) |
| two bedroom family apartments Thessaloniki city centre book direct | No | [Booking](https://www.booking.com/hotel/gr/kentrikotato.en-gb.html) |
| apartment with private parking Ano Poli Thessaloniki direct booking | Yes | [Homevision 605605](https://booking.homevision.gr/el/properties/homevision-ano-poli-sea-view-parking-605605) appeared in Greek for an English query |

## 2026-12-25 · Business profile and trust checks

- The company account showed one Verified Homevision profile, category Property management company. Keep the service-area setup with no public office. Do not request a verification video or publish a city-centre pin as an office. The current GBP landline and daily 09:00–21:00 hours were confirmed. The website mobile is a separate contact.
- Greek description observed in the manager. Thessaloniki, Peraia and Halkidiki, website tracking link and six service additions were submitted for review. Logo upload attempted, public display unconfirmed. Verify publication before resubmitting. The [GBP destination](https://www.homevision.gr/el/management?utm_source=google&utm_medium=organic&utm_campaign=gbp) returned HTTP 200 without redirect, retained its query, declared the clean www canonical and contained the owner-assessment section. No submission or GA event generated by this HTML check.
- Read-only production sample across seven locales. All seven www home pages and 14 About pages across both hosts returned 200 with the expected www canonical. Seven booking locale roots redirected to their localized properties catalog with HTTP 200 and corresponding www catalog canonical. These checks do not determine Google-selected canonicals.
- All 14 About pages displayed 50+, 4.8★ and 3,000+. All seven www home pages exposed 0.0 stars and 0% in initial HTML before client animation. No aggregateRating found in inline JSON-LD in the 29 responses sampled. Guest ratings must not be attributed to Google Business Profile. The snapshot showed no company reviews. Do not use the unsupported counters as evidence of portfolio performance.
- All 29 pages linked to Instagram homevision.gr. No Facebook link was present in the sample. The ten Facebook backlinks in the Dec 15 Search Console export include eight group posts, one photo and one unconfirmed page. They do not authenticate a business Page.

## 2026-12-28 to 30 · Identity and language consistency

- On Dec 28 the verified company profile listed the [Facebook page supplied by Andreas](https://www.facebook.com/profile.php?id=100092461160837) without a pending label. No need to request or resubmit it.
- Dec 28 Search Console inspection showed Greek management and English Ano Poli 605605 indexed. Greek Ano Poli was discovered. English Comfort 227094 still showed the Greek apex canonical from Dec 12. The live test allowed indexing with the correct English www declaration. Google's next canonical selection remains unconfirmed.
- On Dec 29 all 14 About pages declared localized www canonicals, but AboutPage.url always pointed to /about, which redirected to /el/about in the test. The eight sampled EL/EN property pages on both hosts had matching VacationRental URLs and canonicals. The About issue does not establish a cause for the Comfort exclusion.
- Dec 30 change set replaces unverified counters on About and TrustBar with localized services, aligns AboutPage with localized metadata, links the verified Facebook identity, adds Peraia to existing service areas and removes the generic company pin and contact map. Property coordinates and commercial terms remain unchanged. The registered address remains visible. Confirm deployment separately.

## 2026-12-31 · Pre-release checks

- The home dashboard in TransparencySection uses fixed illustrative figures (€12,840, +12%, 94%) and sample bookings. PR #17 labels these as an example in seven languages and replaces names with numbered bookings. The figures are not evidence of actual owner returns.
- Local Chromium checks covered About, Contact, TrustBar and the dashboard in seven languages at 320, 360, 390, 768 and 1280 px. No horizontal overflow in the 140 cases checked. Used server-rendered component fixtures, compiled Tailwind CSS and the site fonts. Next navigation, shared page chrome, image loading and motion after hydration were not tested. The 35 trust checks passed on simulated routes. Preview requests redirected to Vercel sign-in.
- PR #16 remains separate. All 19 model tests and 60 mocked conversion checks passed without submissions. Production still returned the generic About URL on Greek booking and Hebrew www. English Comfort on www and Greek Ano Poli on booking declared the expected www property URLs. No new Google-selected canonical result is inferred.

## 2027-01-01 · Approved scope

- Andreas approved #16 and #17 for production. The December 31 signed-in previews worked. About, Contact and the dashboard were checked in seven languages. The Greek home and services paths led to the owner form without submissions. The comparison recalculated and reset correctly. Other languages retain the previous calculator.
- Full management covers Thessaloniki, Peraia and Chalkidiki only. Use this list for the hero, footer, portfolio coverage, owner copy and structured data. It does not imply available rental inventory in every area. Remotehostly coverage and fees are unchanged.
- The portfolio also contained unsupported metrics. Its statistics row is replaced by service areas. No new location pages or Google Business Profile edits.

## 2027-01-01 · Production verification

- Vercel reported success after PR #17. No open pull requests remain. Production smoke checks returned HTTP 200 for the canonical www home, services, management, About, the English Comfort listing and the Greek Ano Poli listing. The same representative property pages on booking returned HTTP 200 and declared the corresponding www canonical.
- The sitemap remains at 212 URLs. The seven localized home pages returned HTTP 200 and self-canonicals on www. The public HTML no longer exposed the removed unsupported Athens/Islands coverage or the old 50+/3,000+/rating counters in the tested home pages. About contains the verified Facebook identity, and Contact has no embedded Google Maps iframe.
- Search Console canonical selection and indexing remain external Google state. No reindex requests, sitemap submissions, test leads or test bookings were made.

## Next review

After release run `node scripts/check-trust-pages.mjs` for 35 production pages and recheck independent property URLs. Verify the profile services and logo before any resubmission. Verify testimonial provenance separately before using quotes as evidence of results. Recheck GSC canonical selection and first genuine events as data becomes available. Repeat the fixed queries around 2027-01-24, separately recording actual AI answer citations.
