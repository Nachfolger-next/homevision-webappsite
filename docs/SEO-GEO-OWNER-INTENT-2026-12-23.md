# Greek owner acquisition — 2026-12-23

## Scope and evidence
Qualitative web search sample on Dec 23 for Greek owner commercial intent, not a Google ranking report or keyword-volume estimate. The finalized GSC export through Dec 15 showed only 27 visible property-management impressions and zero clicks in the previous 90 days. No claim that every target query has actual search volume; validate via GSC as discovery grows.

| Owner intent | Public competitor evidence | Homevision destination |
|---|---|---|
| Company for Airbnb management Thessaloniki | [Arcus BnB](https://www.arcusbnb.com/el), [Zeusbnb](https://zeusbnb.com/) emphasize end-to-end service, on-site work, owner visibility | /el/management |
| Fees, services, what is included | [Arcus services and fees](https://www.arcusbnb.com/el/about/services-fees) distinguishes 3 tiers and calculation basis; [WelcomeBnB](https://welcomebnb.gr/about-us/) emphasizes owner reporting | /el/services |
| Return vs long-term rental | Owner estimate offers exist on [Arcus owner management](https://www.arcusbnb.com/owners/short-term-management) | /el/journal/short-term-vs-long-term-rentals |
| Existing listing, change property manager | Existing management landing speaks to existing Airbnb; a transition checklist helps distinguish from a generic new-property pitch | /el/management#change-management |

Do not treat the competitor percentages as directly comparable: service scope, calculation base, VAT, cleaning and other charges differ. No new Homevision prices or fees are proposed or authorized. No unverified reviews, revenue case studies or guaranteed returns.

## Implementation rationale

- The primary full-management package CTA on Greek /services previously sent visitors to the general /contact form, which does not record owner_lead_submit. Route to the already-existing owner assessment section. Keep event names, consent and API success conditions unchanged.
- Greek owner form: optional area and property stage; include both in the existing message payload so no new API contract or analytics PII. General contact unaffected.
- Server-rendered native FAQ disclosure gives users the answers without JS and matches the existing FAQ structured data. Improve Greek answers on fees, transition, initial evaluation, comparison, loss/insurance and tax; avoid broad guarantees and fixed tax claims. [AADE official guide](https://www.aade.gr/sites/default/files/2024-09/odigos_vrachicronias_n.5073%202023_final_CLEAN.docx_0.pdf) describes different situations. This is general information, not individualized legal/tax advice.
- Avoid duplicate thin landing pages for near-synonyms or invented search volumes; build authority around the existing high-intent pages and use internal links. Later, evaluate a separately useful guide only after evidence of demand.
- Clarify Greek copy without changing the existing publicly displayed starting fee 15% plus VAT or any actual agreement. Remove absolute or potentially misleading Greek marketing statements such as zero-risk and 0% commission where scope was not explained.

## Next
Check preview and deployment; run network-free mocked form checks, verify owner CTA, native FAQ HTML and schema, form fields and existing comparison links. Do not send test leads or reservations to production. Review GSC post-reindexing and reconcile genuine leads, then GBP/citations and GEO answer baseline.
