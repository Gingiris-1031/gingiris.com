// Public measurement ID, not a credential. No analytics requests before opt-in.
(() => {
  const id = 'G-BNC6S289G2';
  const key = 'gingiris-analytics-consent-v1';
  const ttl = 180 * 86400000;
  const banner = document.getElementById('analytics-consent');
  const settings = document.getElementById('analytics-settings');
  const withdraw = document.getElementById('analytics-withdraw');
  if (!banner || window.__gingirisAnalytics) return;
  window.__gingirisAnalytics = true;
  // Do not send preview/local/test traffic to the production property.
  const production = location.hostname === 'gingiris.com' && /^\/(en|zh)(\/|$)/.test(location.pathname);
  const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  let choice = 'unset';
  let started = false;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && Date.now() - saved.at < ttl && ['granted', 'denied'].includes(saved.value)) choice = saved.value;
  } catch { /* Storage is optional; navigation must never depend on analytics. */ }
  if (privacySignal) choice = 'denied';
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, JSON.stringify({ value, at: Date.now() })); } catch {}
  }
  function command() { window.dataLayer.push(arguments); }
  function pageFields() {
    let referrer = '';
    try { referrer = new URL(document.referrer).origin + '/'; } catch {}
    return { page_location: location.origin + location.pathname, page_referrer: referrer };
  }
  function start() {
    if (started || choice !== 'granted' || !production || privacySignal) return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    command('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    command('js', new Date());
    command('config', id, { ...pageFields(), send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_prefix: 'gm', cookie_domain: 'none', cookie_expires: 90 * 86400 });
    command('event', 'page_view', { ...pageFields(), send_to: id });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function render() {
    banner.hidden = choice !== 'unset' || privacySignal;
    withdraw.hidden = choice !== 'granted';
  }
  function revoke() {
    save('denied');
    window['ga-disable-' + id] = true;
    // Only remove this integration's host-only cookies, not other sites' cookies.
    document.cookie.split(';').forEach((entry) => {
      const name = entry.trim().split('=')[0];
      if (name.startsWith('gm_')) document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
    });
    render();
    if (started) location.reload();
  }
  settings?.addEventListener('click', () => { banner.hidden = false; });
  withdraw?.addEventListener('click', revoke);
  document.querySelectorAll('[data-analytics-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.analyticsChoice !== 'granted' || privacySignal) return revoke();
      save('granted'); render(); start();
    });
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key && started) location.reload();
  });
  document.addEventListener('click', (event) => {
    if (!event.isTrusted) return;
    const target = event.target instanceof Element ? event.target.closest('a,button,.launch-outline > summary') : null;
    if (!target) return;
    const locale = location.pathname.split('/')[1];
    const serviceRoot = '/' + locale + '/services';
    const isServicePath = (path) => path === serviceRoot || path.startsWith(serviceRoot + '/');
    const surface = location.pathname.includes('/insights/') ? 'insight' : isServicePath(location.pathname) ? 'services' : 'site';
    const placement = target.closest('footer') ? 'footer' : target.closest('header') ? 'header' : 'body';
    let eventName, method, destinationPath;
    if (target.matches('[data-copy-wechat]')) { eventName = 'contact_intent'; method = 'copy_request'; }
    else if (target.matches('[data-open="contact"]')) { eventName = 'contact_intent'; method = 'open_contact'; }
    else if (target.matches('.launch-outline:not([open]) > summary')) {
      eventName = 'learning_outline_click';
      method = 'launch_guide';
    }
    else if (target.matches('[data-open="bundle"]')) {
      eventName = 'learning_outline_click';
      method = 'full_catalog';
    }
    else if (target.tagName === 'A') {
      let url;
      try { url = new URL(target.href, location.origin); } catch { return; }
      if (url.origin !== location.origin) return;
      if (['/downloads/customer-interview-template-en.md', '/downloads/customer-interview-evidence-card-en.csv', '/downloads/customer-interview-evidence-card-zh.csv'].includes(url.pathname)) {
        eventName = 'interview_download_click';
        method = url.pathname.endsWith('.csv') ? 'evidence_card' : 'interview_script';
        destinationPath = url.pathname;
      }
      else if (isServicePath(url.pathname) && url.pathname !== location.pathname) { eventName = 'seo_cta_click'; method = 'services_link'; }
      else if (url.pathname === location.pathname && url.hash === '#contact') { eventName = 'contact_intent'; method = 'contact_anchor'; }
      else if (url.pathname === '/' + locale + '/learning' && ['', '#bundle', '#packs'].includes(url.hash)) {
        eventName = 'seo_cta_click';
        method = url.hash === '#bundle' ? 'bundle_link' : 'learning_link';
        destinationPath = url.pathname;
      }
      // Only public, known service routes; never arbitrary paths or query strings.
      if ([serviceRoot, serviceRoot + '/competitive-analysis-consulting', serviceRoot + '/ai-saas-go-to-market-consulting', serviceRoot + '/open-source-growth-consulting', serviceRoot + '/ai-brand-voice-system'].includes(url.pathname)) destinationPath = url.pathname;
    }
    if (!eventName) return;
    // No text, user input, query strings, identifiers, or full referrer URLs.
    const fields = { surface, placement, locale, method, ...(destinationPath ? { destination_path: destinationPath } : {}) };
    if (typeof window.gingirisTrack === 'function') window.gingirisTrack(eventName, fields);
    if (started && choice === 'granted') command('event', eventName, { ...pageFields(), send_to: id, ...fields, transport_type: 'beacon' });
  });
  render(); start();
})();
