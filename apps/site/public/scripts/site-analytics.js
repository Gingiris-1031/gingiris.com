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
  const validation = /(?:^|[?&])(?:qa|test|internal|devin|acceptance)=(?:1|true)(?:&|$)/i.test(location.search);
  const production = !validation && location.hostname === 'gingiris.com' && /^\/(en|zh)(\/|$)/.test(location.pathname);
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
  function describeTarget(target) {
    const locale = location.pathname.split('/')[1];
    const serviceRoot = '/' + locale + '/services';
    const isServicePath = (path) => path === serviceRoot || path.startsWith(serviceRoot + '/');
    const surface = location.pathname.includes('/insights/') ? 'insight' : isServicePath(location.pathname) ? 'services' : 'site';
    const placement = target.closest('footer') ? 'footer' : target.closest('header') ? 'header' : 'body';
    let eventName, method, destinationPath;
    const consultation = target.matches('[data-copy-consultation]');
    const resource = target.matches('[data-copy-pack]') || target.matches('[data-copy-wechat]');
    if (consultation || resource) { eventName = 'contact_intent'; method = 'copy_request'; }
    else if (target.matches('[data-open="contact"]')) { eventName = 'contact_intent'; method = 'open_contact'; }
    else if (target.matches('.launch-outline:not([open]) > summary')) {
      eventName = 'learning_outline_click';
      method = 'launch_guide';
    }
    else if (target.matches('[data-open="bundle"]')) {
      eventName = 'learning_outline_click';
      method = 'full_catalog';
    }
    else if (target.matches('[data-open^="pack-"]')) {
      eventName = 'learning_outline_click';
      method = 'individual_pack';
    }
    else if (target.matches('.learning-catalog-document:not([open]) > summary')) {
      eventName = 'learning_outline_click';
      method = 'document_preview';
    }
    else if (target.tagName === 'A') {
      let url;
      try { url = new URL(target.href, location.origin); } catch { return; }
      if (url.origin === 'https://tools.gingiris.com' && url.pathname === '/tools/github-star-tracker/') {
        eventName = 'seo_cta_click';
        method = 'star_tracker';
        destinationPath = url.pathname;
      }
      else if (url.origin === 'https://tools.gingiris.com' && /^\/(zh\/)?skills\/examples\/(gr-user-interview|gr-brand-voice-calibration)\/$/.test(url.pathname)) {
        eventName = 'seo_cta_click';
        method = 'skill_example';
        destinationPath = url.pathname;
      }
      else if (url.origin === 'https://tools.gingiris.com' && url.pathname === '/tools/cpm-calculator/') {
        eventName = 'seo_cta_click';
        method = 'cpm_calculator';
        destinationPath = url.pathname;
      }
      else if (url.origin === 'https://gingiris.gumroad.com' && /^\/l\/gingiris-(growth-library|user-interviews|ai-pricing|creator-partnerships)$/.test(url.pathname)) {
        eventName = 'seo_cta_click';
        method = 'gumroad';
        destinationPath = url.pathname;
      }
      else if (url.origin !== location.origin) return;
      if (['/downloads/customer-interview-template-en.md', '/downloads/customer-interview-template-zh.md', '/downloads/customer-interview-evidence-card-en.csv', '/downloads/customer-interview-evidence-card-zh.csv'].includes(url.pathname)) {
        eventName = 'interview_download_click';
        method = url.pathname.endsWith('.csv') ? 'evidence_card' : 'interview_script';
        destinationPath = url.pathname;
      }
      else if (url.pathname === '/downloads/brand-voice-scorecard.xlsx' || url.pathname === '/downloads/brand-voice-example.xlsx') {
        eventName = 'brand_voice_download_click';
        method = url.pathname.endsWith('-example.xlsx') ? 'voice_example' : 'voice_scorecard';
        destinationPath = url.pathname;
      }
      else if (target.matches('[data-related-insight]') && url.pathname.startsWith('/' + locale + '/insights/')) {
        eventName = 'seo_cta_click';
        method = 'related_insight';
        destinationPath = url.pathname;
      }
      else if (isServicePath(url.pathname) && url.pathname !== location.pathname) { eventName = 'seo_cta_click'; method = 'services_link'; }
      else if (url.pathname === location.pathname && url.hash === '#contact') { eventName = 'contact_intent'; method = 'contact_anchor'; }
      else if (url.pathname === '/' + locale + '/learning' && ['', '#bundle', '#packs', '#english-library'].includes(url.hash)) {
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
    if (consultation || resource || method === 'open_contact') {
      fields.contact_role = consultation ? 'consultation' : 'bundle_sales';
    }
    if (method === 'related_insight') fields.placement = 'article_aside';
    else if (target.closest('#wechat-dialog')) fields.placement = 'wechat_dialog';
    else if (target.closest('#learning-catalog-dialog')) fields.placement = 'catalog';
    else if (target.closest('#bundle')) fields.placement = 'bundle';
    else if (target.closest('#packs')) fields.placement = 'packs';
    else if (target.closest('.learning-cta-band')) fields.placement = 'learning_bottom';
    return { eventName, fields };
  }

  function send(name, fields) {
    if (!production || privacySignal) return;
    if (typeof window.gingirisTrack === 'function') window.gingirisTrack(name, fields);
    if (started && choice === 'granted') command('event', name, { ...pageFields(), send_to: id, ...fields, transport_type: 'beacon' });
  }

  const calculator = document.querySelector('[data-rate-check]');
  if (calculator) {
    function onRateChange(event) {
      if (!event.isTrusted || calculator.querySelector('input:invalid')) return;
      calculator.removeEventListener('change', onRateChange);
      send('consulting_rate_calculated', {
        surface: 'insight', placement: 'body', locale: location.pathname.split('/')[1], method: 'rate_calculator'
      });
    }
    calculator.addEventListener('change', onRateChange);
  }

  const selector = 'a,button,.launch-outline > summary,.learning-catalog-document > summary';
  document.addEventListener('click', (event) => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const target = event.target.closest(selector);
    const action = target && describeTarget(target);
    if (action) {
      send(action.eventName, action.fields);
      if (action.fields.method === 'gumroad') send('gumroad_click', action.fields);
    }
  });

  document.addEventListener('wechat:copy-result', (event) => {
    if (!(event.target instanceof Element) || typeof event.detail !== 'boolean') return;
    const action = describeTarget(event.target);
    if (action?.fields.method !== 'copy_request') return;
    send(event.detail ? 'wechat_copy_success' : 'wechat_copy_failed', action.fields);
  });

  // Count each actionable element once per page, including buttons inside dialogs.
  if (production && !privacySignal && typeof IntersectionObserver === 'function') {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
        const action = describeTarget(entry.target);
        if (!action) continue;
        observer.unobserve(entry.target);
        send('cta_view', action.fields);
      }
    }, { threshold: 0.5 });
    document.querySelectorAll(selector).forEach(target => {
      if (describeTarget(target)) observer.observe(target);
    });
  }
  render(); start();
})();
