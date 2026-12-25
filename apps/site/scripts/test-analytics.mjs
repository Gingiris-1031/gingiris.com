import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../public/scripts/site-analytics.js', import.meta.url), 'utf8');
function setup({ calculator, visibleButton, search = "", saved, host = 'gingiris.com', privacy = false, storageFails = false } = {}) {
  const handlers = {}, scripts = [], cookies = [];
  const el = (dataset = {}) => ({ hidden: true, dataset, addEventListener(type, fn) { this[type] = fn; } });
  const elements = { 'analytics-consent': el(), 'analytics-settings': el(), 'analytics-withdraw': el() };
  const allow = el({analyticsChoice: 'granted'}), deny = el({analyticsChoice: 'denied'});
  const location = { search, hostname: host, pathname: '/en/insights/test', origin: 'https://' + host, reloaded: false, reload() { this.reloaded = true; } };
  const document = {
    referrer: 'https://google.com/search?q=private@example.com',
    getElementById: (id) => elements[id],
    querySelector: selector => selector === '[data-rate-check]' ? calculator : null,
    querySelectorAll: selector => selector === '[data-analytics-choice]' ? [allow, deny] : visibleButton ? [visibleButton] : [],
    createElement: () => ({}),
    head: { append: (s) => scripts.push(s) },
    addEventListener: (type, fn) => { handlers[type] = fn; },
    get cookie() { return 'gm_ga=1; other_cookie=2'; },
    set cookie(v) { cookies.push(v); },
  };
  class Element {}
  const window = { addEventListener: (t, f) => { handlers[t] = f; } };
  const localStorage = { getItem: () => { if (storageFails) throw Error(); return saved ? JSON.stringify({value:saved,at:Date.now()}) : null; }, setItem() { if(storageFails) throw Error(); } };
  const context = vm.createContext({ document, window, location, localStorage, navigator: { globalPrivacyControl: privacy }, Element, URL, Date });
  let visibility;
  if (visibleButton) {
    context.IntersectionObserver = class {
      constructor(callback) { visibility = callback; }
      observe(target) { assert.equal(target, visibleButton); }
      unobserve(target) { target.unobserved = true; }
    };
  }
  vm.runInContext(source, context);
  const events = () => (window.dataLayer || []).map((args) => Array.from(args));
  const click = (href, attrs = {}, trusted = true) => {
    const target = new Element();
    Object.assign(target, {tagName:'A',href,matches: (s) => !!attrs[s], closest: () => null});
    const origin = new Element(); origin.closest = () => target;
    handlers.click({target:origin,isTrusted:trusted});
  };
  function copyResult(selector, detail) {
    const target = new Element();
    Object.assign(target, { matches: s => s === selector, closest: () => null });
    handlers['wechat:copy-result']({target, detail});
  }
  return {elements,allow,deny,scripts,window,location,events,click,cookies,context,copyResult,visibility};
}
{
  const page = setup({saved: 'granted'});
  page.click('/downloads/customer-interview-template-en.md?private=redacted');
  page.click('/downloads/customer-interview-template-zh.md');
  page.click('/downloads/customer-interview-evidence-card-zh.csv');
  page.click('/downloads/customer-interview-evidence-card-en.csv');
  page.click('/downloads/unknown.csv');
  page.click('https://example.org/downloads/customer-interview-template-en.md');
  const clicks = page.events().filter(event => event[1] === 'interview_download_click');
  assert.deepEqual(Array.from(clicks, event => event[2].method), ['interview_script', 'interview_script', 'evidence_card', 'evidence_card']);
  assert.equal(clicks[0][2].destination_path, '/downloads/customer-interview-template-en.md');
}
let t = setup();
assert.equal(t.scripts.length,0); assert.equal(t.elements['analytics-consent'].hidden,false);
t.click('https://gingiris.com/en/services'); assert.equal(t.events().length,0);
t.allow.click(); assert.equal(t.scripts.length,1);
assert.equal(t.events().filter(e=>e[1]==='page_view').length,1);
t.allow.click(); assert.equal(t.scripts.length,1);
t.click('https://gingiris.com/en/services?email=secret');
assert.equal(t.events().filter(e=>e[1]==='seo_cta_click').length,1);
assert.equal(JSON.stringify(t.events()).includes('private@'),false);
assert.equal(JSON.stringify(t.events()).includes('secret'),false);
assert.equal(t.events().find(e=>e[1]==='seo_cta_click')[2].page_referrer,'https://google.com/');
t.click('https://other.com/en/services');
t.click('https://gingiris.com/en/services',{},false);
assert.equal(t.events().filter(e=>e[1]==='seo_cta_click').length,1);
t.click('',{'[data-copy-wechat]':true});
assert.equal(t.events().find(e=>e[1]==='contact_intent')[2].method,'copy_request');
t.deny.click(); assert.equal(t.window['ga-disable-G-BNC6S289G2'],true); assert.equal(t.location.reloaded,true);
assert.equal(t.cookies.length,1); assert.ok(t.cookies[0].startsWith('gm_'));
const count=t.events().length;t.click('https://gingiris.com/en/services');assert.equal(t.events().length,count);
for (const opts of [{saved:'denied'},{saved:'granted',privacy:true},{saved:'granted',host:'preview.vercel.app'},{saved:'granted',search:'?qa=1'}]) {
  const x=setup(opts);assert.equal(x.scripts.length,0);
}
t=setup({saved:'granted'});assert.equal(t.scripts.length,1);
vm.runInContext(source,t.context);assert.equal(t.scripts.length,1);
t=setup({storageFails:true});t.allow.click();assert.equal(t.scripts.length,1);
t=setup({saved:'granted'});
t.click('https://gingiris.com/en/services/competitive-analysis-consulting?private=secret');
assert.equal(t.events().find(e=>e[1]==='seo_cta_click')[2].destination_path,'/en/services/competitive-analysis-consulting');
t.click('https://gingiris.com/en/services-other');
t.click('https://other.com/en/services/competitive-analysis-consulting');
assert.equal(t.events().filter(e=>e[1]==='seo_cta_click').length,1);
t.location.pathname='/en/services/competitive-analysis-consulting';
t.click('https://gingiris.com/en/services/competitive-analysis-consulting#contact');
assert.equal(t.events().find(e=>e[1]==='contact_intent')[2].surface,'services');
assert.equal(JSON.stringify(t.events()).includes('secret'),false);
console.log('PASS: consent, privacy signals, preview isolation, URL redaction, CTA routing, no synthetic clicks, withdrawal, storage failure, duplicate initialization');
for (const locale of ['zh','en']) for (const slug of ['open-source-growth-consulting','ai-brand-voice-system']) {
  t=setup({saved:'granted'});t.location.pathname=`/${locale}/insights/test`;
  const path=`/${locale}/services/${slug}`;
  t.click(`https://gingiris.com${path}?private=secret`);
  assert.equal(t.events().find(e=>e[1]==='seo_cta_click')[2].destination_path,path);
  assert.equal(JSON.stringify(t.events()).includes('secret'),false);
}
console.log('PASS batch-two destination routing in both languages');
t=setup();const tracked=[];t.window.gingirisTrack=(n,p)=>tracked.push([n,p]);
t.click('https://gingiris.com/en/services?email=secret');
assert.equal(t.events().length,0);assert.equal(tracked.length,1);assert.equal(tracked[0][0],'seo_cta_click');
assert.equal(JSON.stringify(tracked).includes('secret'),false);
t.click('https://gingiris.com/en/services',{},false);assert.equal(tracked.length,1);
console.log('PASS cookieless CTA tracking without GA consent');
for (const locale of ['zh', 'en']) {
  t=setup({saved:'granted'});t.location.pathname=`/${locale}/insights/test`;
  for (const hash of ['', '#bundle', '#packs']) {
    t.click(`https://gingiris.com/${locale}/learning?email=secret${hash}`);
    const e=t.events().filter(e=>e[1]==='seo_cta_click').at(-1);
    assert.equal(e[2].destination_path,`/${locale}/learning`);
    assert.equal(e[2].method,hash==='#bundle'?'bundle_link':'learning_link');
  }
  assert.equal(t.events().filter(e=>e[1]==='seo_cta_click').length,3);
  for (const href of [`https://other.com/${locale}/learning#bundle`, `https://gingiris.com/${locale}/learning-other`, `https://gingiris.com/${locale}/learning#unknown`]) t.click(href);
  t.click(`https://gingiris.com/${locale}/learning#bundle`,{},false);
  assert.equal(t.events().filter(e=>e[1]==='seo_cta_click').length,3);
  assert.equal(JSON.stringify(t.events()).includes('secret'),false);
  t.deny.click();const before=t.events().length;
  t.click(`https://gingiris.com/${locale}/learning#bundle`);
  assert.equal(t.events().length,before);
}
console.log('PASS bilingual learning/bundle routing, external/hash exclusions, query redaction, trusted clicks and GA withdrawal');

for (const locale of ['en', 'zh']) {
  const page = setup({ saved: 'granted' });
  page.location.pathname = '/' + locale + '/learning';
  page.click('', { '.launch-outline:not([open]) > summary': true });
  page.click('', { '[data-open="bundle"]': true });
  const events = page.events().filter(event => event[1] === 'learning_outline_click');
  assert.deepEqual(Array.from(events, event => event[2].method), ['launch_guide', 'full_catalog']);
}

for (const locale of ['en', 'zh']) {
  const page = setup({ saved: 'granted' });
  page.location.pathname = '/' + locale + '/insights/open-source-launch-first-week';
  page.click('https://tools.gingiris.com/tools/github-star-tracker/?via=secret#launch-week');
  page.click('https://example.org/tools/github-star-tracker/');
  page.click('https://tools.gingiris.com/tools/other/');
  const clicks = page.events().filter(event => event[1] === 'seo_cta_click');
  assert.equal(clicks.length, 1);
  assert.equal(clicks[0][2].method, 'star_tracker');
  assert.equal(clicks[0][2].destination_path, '/tools/github-star-tracker/');
  assert.equal(JSON.stringify(clicks).includes('secret'), false);
}

for (const [selector, role] of [
  ['[data-copy-pack]', 'bundle_sales'],
  ['[data-copy-wechat]', 'bundle_sales'],
  ['[data-copy-consultation]', 'consultation'],
]) {
  const visibleButton = { matches: s => s === selector, closest: () => null };
  const page = setup({ saved: 'granted', visibleButton });
  const tracked = [];
  page.window.gingirisTrack = (name, fields) => tracked.push([name, fields]);
  page.visibility([{target:visibleButton, isIntersecting:true, intersectionRatio:0.4}]);
  assert.equal(tracked.length, 0);
  page.visibility([{target:visibleButton, isIntersecting:true, intersectionRatio:0.5}]);
  assert.equal(visibleButton.unobserved, true);
  page.click('', {[selector]:true});
  page.copyResult(selector, true);
  page.copyResult(selector, false);
  page.copyResult(selector, 'secret');
  page.copyResult('[data-open="contact"]', true);
  assert.deepEqual(tracked.map(([name]) => name), ['cta_view', 'contact_intent', 'wechat_copy_success', 'wechat_copy_failed']);
  for (const [,fields] of tracked) assert.equal(fields.contact_role, role);
  assert.equal(page.events().filter(e => e[1] === 'wechat_copy_success').length, 1);
  assert.equal(JSON.stringify(page.events()).includes('secret'), false);
}
console.log('PASS visible CTAs, contact roles and clipboard outcomes');

{
  let change;
  let invalid = true;
  const calculator = {
    addEventListener(type, listener) { if (type === 'change') change = listener; },
    removeEventListener(type, listener) { if (type === 'change' && listener === change) change = null; },
    querySelector: () => invalid,
  };
  const page = setup({saved: 'granted', calculator});
  const results = () => page.events().filter(event => event[1] === 'consulting_rate_calculated');
  change({isTrusted:true});
  invalid = false;
  change({isTrusted:false});
  assert.equal(results().length, 0);
  change({isTrusted:true, target:{value:'private-fee'}});
  assert.equal(results().length, 1);
  assert.equal(change, null);
  assert.equal(JSON.stringify(results()).includes('private-fee'), false);
}

for (const locale of ['en', 'zh']) {
  const page = setup({saved: 'granted'});
  page.location.pathname = '/' + locale + '/insights/train-ai-brand-voice';
  page.click('/downloads/brand-voice-scorecard.xlsx?private=secret');
  page.click('https://example.com/downloads/brand-voice-scorecard.xlsx');
  page.click('/downloads/brand-voice-example.xlsx');
  const downloads = page.events().filter(event => event[1] === 'brand_voice_download_click');
  assert.equal(downloads.length, 2);
  assert.equal(downloads[1][2].method, 'voice_example');
  assert.equal(downloads[0][2].destination_path, '/downloads/brand-voice-scorecard.xlsx');
  assert.equal(downloads[0][2].locale, locale);
}

for (const prefix of ['', '/zh']) {
  const page = setup({saved: 'granted'});
  const path = prefix + '/skills/examples/gr-user-interview/';
  page.click('https://tools.gingiris.com' + path + '?qa=secret');
  page.click('https://example.org' + path);
  const clicks = page.events().filter(event => event[1] === 'seo_cta_click');
  assert.equal(clicks.length, 1);
  assert.equal(clicks[0][2].method, 'skill_example');
  assert.equal(clicks[0][2].destination_path, path);
}

{
  const page = setup({saved: 'granted'});
  const path = '/en/insights/client-onboarding-checklist';
  page.click(path + '?hidden=secret', {'[data-related-insight]':true});
  page.click('https://example.org' + path, {'[data-related-insight]':true});
  const clicks = page.events().filter(event => event[1] === 'seo_cta_click');
  assert.equal(clicks.length, 1);
  assert.equal(clicks[0][2].destination_path, path);
  assert.equal(clicks[0][2].placement, 'article_aside');
}

{
  const page = setup({saved: 'granted'});
  page.location.pathname = '/zh/insights/influencer-rate-card';
  page.click('https://tools.gingiris.com/tools/cpm-calculator/?private=secret');
  const clicks = page.events().filter(event => event[1] === 'seo_cta_click');
  assert.equal(clicks[0][2].method, 'cpm_calculator');
  assert.equal(clicks[0][2].destination_path, '/tools/cpm-calculator/');
}

{
  const page = setup({ saved: 'granted' });
  page.location.pathname = '/en/learning';
  page.click('https://gingiris.gumroad.com/l/gingiris-growth-library?utm_source=secret');
  page.click('https://example.com/l/gingiris-growth-library');
  page.click('https://gingiris.gumroad.com/l/another-product');
  const clicks = page.events().filter(event => event[1] === 'seo_cta_click');
  assert.equal(clicks.length, 1);
  assert.equal(page.events().filter(event => event[1] === 'gumroad_click').length, 1);
  assert.equal(clicks[0][2].method, 'gumroad');
  assert.equal(clicks[0][2].destination_path, '/l/gingiris-growth-library');
  assert.equal(JSON.stringify(clicks).includes('secret'), false);
}
