# Homevision — SEO & GEO roadmap

Last updated: 2026-12-23 (Europe/Athens). This is the project's single source of truth; update it after each release and measurement cycle. Git history/PRs are the implementation record. No ranking or booking guarantees.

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
| P1 | Maps and authority | Not audited in this phase | Review Google Business Profile business details, category, website, legitimate reviews and citation consistency; identify relevant directories/partnerships and acquire genuine links. No fabricated reviews or paid link schemes |
| P2 | GEO | Technical content and structured data support AI retrieval but no AI ranking guarantee | Establish dated baseline of actual search answers for specific traveller and Greek owner queries, record source citations and whether Homevision is mentioned. Separate each platform and locale; repeat monthly |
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

## Next review

After PR #14 (published Dec 22) and PR #15 (published Dec 23): check indexing and canonical report when Google refreshes; next independently perform Google Business Profile authority audit and GEO baseline. Update this document with measured outcomes and PR numbers, not speculative ranking claims.
