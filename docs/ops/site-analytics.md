# Gingiris main-site analytics

Authorized and created on 2026-12-06. Separate from AnyRival and Growth Tools.

- Account: 238088381 (existing Yipei Wei account)
- Property: 567526180, Gingiris Main Site (gingiris.com)
- Web stream: 16489042414, https://gingiris.com
- Public measurement ID: G-BNC6S289G2
- Reporting timezone: China, GMT+08:00. Currency: CNY.
- Enhanced measurement disabled in stream settings. No Ads linking or user ID.

## Collection boundaries

The bilingual consent notice loads no Google tag before opt-in. Refusal does not
block the site. Consent preferences expire after 180 days. DNT/GPC block loading.
Only production gingiris.com /en and /zh pages initialize analytics; preview and
localhost are excluded. Advertising consent stays denied; Google signals and ad
personalization are disabled. The Google privacy-policy link is visible in the
notice. This is a technical consent mechanism, not a claim of legal certification.

Page location excludes query and fragment. Referrer is origin only. This limits
granular attribution: UTM campaign reporting is not implemented in this version.
No form contents, user identity, email, WeChat identity or report text is collected
by our custom events. Google's standard device/session data is still processed
after opt-in. Host-only analytics cookies use the gm prefix and 90-day expiry.
Withdrawal disables this ID, clears this integration's cookies and reloads.

| Event | Meaning | Not proof of |
|---|---|---|
| page_view | Consenting page visit | Read or conversion |
| seo_cta_click | Same-language services link clicked | Contact or signup |
| contact_intent | Contact anchor/open action or copy request | Successful clipboard write, WeChat add or payment |

Custom parameters: locale, surface, placement, method. Page location gives the
source page. Real inquiries must be reconciled separately with business evidence;
no synthetic verified_inquiry or generate_lead event is emitted. Do not mark these
micro-actions as completed sales. Consent/blocked visitors are outside coverage.

## Cookieless PostHog counting (added 2026-12-12)

GA4 above only sees visitors who opt in. To measure every production visitor,
`apps/site/public/scripts/site-posthog.js` sends cookieless PostHog events to the
shared Gingiris project (same project as AnyRival and tools, `site=main`).

- `cookieless_mode: 'always'`: no cookies or localStorage; PostHog derives a
  daily-rotating visitor hash server-side (project setting
  `cookieless_server_hash_mode` must be enabled). No person profiles.
- Events: `$pageview`, `$pageleave`, and the same `seo_cta_click` /
  `contact_intent` events as GA4 with the same fields. No autocapture or replay.
- URLs keep path and `utm_*` only; external referrers are reduced to origin.
- Production /en and /zh only; DNT/GPC disable it. The consent notice mentions it.
- Test: `node apps/site/scripts/test-posthog.mjs`. Rollback: remove the
  `site-posthog.js` script tag from SiteAnalytics.astro.

## Validation and rollback

`node apps/site/scripts/test-analytics.mjs` runs offline with stubs and sends no
traffic. Run the repository check/build as well. Production script presence and
offline tests do not prove GA4 receipt. Check the new property's realtime/event
reports separately after legitimate traffic arrives; never report missing events
as zero user actions. If a live debug test is authorized, label and exclude it.

Rollback: remove the SiteAnalytics import and component from BaseLayout. This
stops new page-load collection without changing URLs, content, other properties
or deleting historical GA data. Do not delete the new property to roll back code.

References:
- https://developers.google.com/tag-platform/security/guides/consent
- https://developers.google.com/analytics/devguides/collection/ga4/reference/config
