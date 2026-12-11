# Service landing pages

## Current scope correction — 2026-12-06

Iris explicitly confirmed all four scenarios are entry points for a single consultation, NOT project-delivery packages. The authoritative shared bilingual terms are `apps/site/src/data/consultation-policy.ts`, rendered on the hub and all eight scenario pages. Earlier prospective deliverable descriptions below are superseded by this correction. Only advance reading of 3–5 core questions, verbal advice during the paid session, full recording and Feishu automated notes are included. No default full materials review, dashboard analysis, product trial, competitor research, data analysis or extra written report. In-depth diagnosis is separately scoped and priced. Prices: 30 minutes RMB 800; 60 minutes RMB 1,500. Booking is confirmed after time agreement and WeChat payment. Preserve the exact rescheduling, cancellation, invoice and confidentiality terms in both languages.

Scenario tables describe discussion topics, not promised documents. Do not restore execution briefs, voice-guide delivery or installation audits as included work. Header resource menus link existing Insights/Learning section anchors; no new category URLs. Dropdown links use 15px text with at least 44px target height. Validate `test-resource-navigation.mjs` in addition to the checks below.

Four distinct advisory Page Owners, each in English and Chinese:

- `/[locale]/services/competitive-analysis-consulting`: paid help with a competitive decision, not another competitor-analysis template.
- `/[locale]/services/ai-saas-go-to-market-consulting`: scoped early-market advisory, not a guaranteed user-acquisition outcome.
- `/[locale]/services/open-source-growth-consulting`: project adoption and community advisory, not a duplicate Stars/README tutorial or purchased attention.
- `/[locale]/services/ai-brand-voice-system`: a scoped founder voice workflow engagement, not a duplicate instructional voice guide or default model fine-tuning.

Shared content lives in `apps/site/src/data/service-pages.ts`. Keep header/footer, service hub, sitemap and bilingual routes in sync with that registry. Existing Insights URLs and article title/meta remain unchanged. Fourteen article language-page CTAs now lead to the relevant service (eight in batch one, six in batch two). Updated article dates reflect actual internal-link changes, not new source articles.

## Brand and evidence gate

Reuse BaseLayout, SiteHeader, SiteFooter and the current global typography/colors. Use the existing logo/QR assets without distortion. Preserve Josefin Slab and LXGW WenKai, pale green/blue brand accents, black/white, thin borders and pill CTAs. Do not import the separate AnyRival design proposal or override global fonts. This release uses repository brand assets; no new Figma library is claimed as verified.

Keep Iris's direct first-person voice in both languages. Each page needs its own audience, deliverables, example, limits and contact route. Examples are explicitly illustrative, not customer results. Public first-party methods are not proof of guaranteed outcomes. No new client endorsements, financial claims, prices, or turnaround guarantees.

## Measurement

`seo_cta_click` covers links to the locale's service hub and child routes. `contact_intent` covers contact-anchor clicks. Both require opt-in and trusted interaction. `surface`, `placement`, `locale`, `method` and allowlisted `destination_path` support attribution; query strings and arbitrary destination paths are excluded. No synthetic production events for QA. A click is not a qualified inquiry or purchase. Real GA4 receipt and actual inquiries must be verified separately.

## Release checks

- `npm run check` and `npm run build` with Node 24.22.x.
- `node apps/site/scripts/test-service-pages.mjs` after build.
- `node apps/site/scripts/test-analytics.mjs`.
- Desktop/mobile visual review, keyboard submenu/Escape, no horizontal overflow; retain visible FAQ matching schema.
- Production readback: all eight service pages 200, unique self-canonical, reciprocal en/zh-CN/x-default, Service/Breadcrumb/FAQ, sitemap loc/lastmod, links and analytics script.

## Batch-two evidence map

- Open source: the existing bilingual `open-source-launch-first-week` first-party retrospective, including its self-reported limitation; `customer-support-knowledge-base` for support handover. The service introduces no new numerical results or customer endorsements.
- Founder voice: `train-ai-brand-voice` and `solo-founder-ai-content-system`, including explicit permission, privacy, evaluation and human-review rules. Preserve the source author's voice; no invented stories or guaranteed savings.
- Service deliverables are prospective scope descriptions, not claims that those deliverables have already produced customer outcomes. Both examples are explicitly illustrative.
- Services are conversion destinations. The existing tutorial Page Owners retain their URLs and informational intent.

## Follow-up and rollback

Track 14/30-day final GSC page+query data, non-brand impressions/clicks, CTA events and separately confirmed inquiries. Service phrases are intent labels, not newly verified volume/KD claims. Do not infer indexing or rankings from sitemap presence. New-page title/meta freeze begins on actual deployment. Fix technical failures promptly; do not rewrite on one low-volume day.

Rollback this release with a reviewed revert if it breaks navigation, introduces 404/canonical errors or enables analytics without consent. Do not force-push or reset unrelated work. If only copy needs correction, issue a narrow patch instead.
