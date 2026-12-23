// Cookieless PostHog counting for every production visitor. The phc_ key is
// public and can only send events. No cookies/localStorage, no person profiles:
// PostHog derives a daily-rotating visitor hash server-side.
(() => {
  if (window.__gingirisPosthog) return;
  window.__gingirisPosthog = true;
  const validation = /(?:^|[?&])(?:qa|test|internal|devin|acceptance)=(?:1|true)(?:&|$)/i.test(location.search);
  const production = !validation && location.hostname === 'gingiris.com' && /^\/(en|zh)(\/|$)/.test(location.pathname);
  if (!production || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  // Keep path and utm_* only; external referrers are reduced to their origin.
  const safe = (value, referrer) => {
    try {
      const url = new URL(value);
      if (referrer && url.origin !== location.origin) return url.origin + '/';
      const kept = new URLSearchParams();
      url.searchParams.forEach((v, k) => { if (/^utm_/.test(k)) kept.set(k, v); });
      const query = kept.toString();
      return url.origin + url.pathname + (query ? '?' + query : '');
    } catch { return ''; }
  };
  // Ad click identifiers the SDK copies into separate properties ($initial_* too).
  const adIds = /(^|_)(gclid|gclsrc|dclid|gbraid|wbraid|gad_source|fbclid|msclkid|mc_cid|igshid|ttclid|twclid|li_fat_id|rdt_cid|epik|qclid|sccid|oppref|bfcid|irclid|_kx)$/i;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register unregister".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  window.posthog.init('phc_o4tUJk8DoHpe8ztms2S6WcKwNkBsJtHmfzCWnb4VE6Zg', {
    api_host: 'https://us.i.posthog.com',
    cookieless_mode: 'always',
    person_profiles: 'identified_only',
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    advanced_disable_decide: true,
    respect_dnt: true,
    before_send(event) {
      try {
        const p = event && event.properties;
        if (p) p.site = 'main';
        [p, p && p.$set, p && p.$set_once, event && event.$set, event && event.$set_once].forEach((o) => {
          if (!o) return;
          Object.keys(o).forEach((k) => {
            if (adIds.test(k)) delete o[k];
            else if (/(url|referrer)$/i.test(k) && typeof o[k] === 'string' && o[k].startsWith('http')) o[k] = safe(o[k], /referrer$/i.test(k));
          });
        });
      } catch {}
      return event;
    },
  });
  window.gingirisTrack = (name, props) => window.posthog.capture(name, props);
})();
