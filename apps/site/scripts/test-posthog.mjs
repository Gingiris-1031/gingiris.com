import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../public/scripts/site-posthog.js', import.meta.url), 'utf8');
function setup({ search = "", host = 'gingiris.com', path = '/en/insights/test', dnt = '0', gpc = false } = {}) {
  const scripts = [];
  const document = { createElement: () => ({}), getElementsByTagName: () => [{ parentNode: { insertBefore: (s) => scripts.push(s) } }] };
  const window = {};
  const context = vm.createContext({ window, document, location: { search, hostname: host, pathname: path, origin: 'https://' + host }, navigator: { doNotTrack: dnt, globalPrivacyControl: gpc }, URL, URLSearchParams });
  window.window = window;
  vm.runInContext(source, context);
  return { window, scripts };
}
let t = setup();
assert.equal(t.scripts.length, 1);
assert.match(t.scripts[0].src, /us-assets\.i\.posthog\.com\/static\/array\.js$/);
const [, config] = t.window.posthog._i[0];
assert.equal(config.cookieless_mode, 'always');
assert.equal(config.autocapture, false);
assert.equal(config.disable_session_recording, true);
const event = config.before_send({ properties: {
  $current_url: 'https://gingiris.com/en/services?email=secret&utm_source=wechat#x',
  $referrer: 'https://www.google.com/search?q=private',
  $prev_pageview_referrer: 'https://gingiris.com/zh/insights/a?token=secret',
  gclid: 'ad-secret', fbclid: 'ad-secret', utm_source: 'wechat',
  $set_once: { $initial_gclid: 'ad-secret', $initial_current_url: 'https://gingiris.com/en?gclid=ad-secret' },
} });
assert.equal(JSON.stringify(event).includes('ad-secret'), false);
assert.equal(event.properties.utm_source, 'wechat');
assert.equal(event.properties.site, 'main');
assert.equal(event.properties.$current_url, 'https://gingiris.com/en/services?utm_source=wechat');
assert.equal(event.properties.$referrer, 'https://www.google.com/');
assert.equal(event.properties.$prev_pageview_referrer, 'https://gingiris.com/zh/insights/a');
t.window.gingirisTrack('seo_cta_click', { method: 'services_link' });
assert.deepEqual(Array.from(t.window.posthog.at(-1)), ['capture', 'seo_cta_click', { method: 'services_link' }]);
for (const opts of [{ host: 'preview.vercel.app' }, { path: '/' }, { dnt: '1' }, { gpc: true }]) {
  const x = setup(opts); assert.equal(x.scripts.length, 0); assert.equal(x.window.gingirisTrack, undefined);
}
console.log('PASS cookieless PostHog: production-only, DNT/GPC, URL redaction, CTA bridge');

assert.equal(setup({search:'?qa=1'}).scripts.length, 0);
