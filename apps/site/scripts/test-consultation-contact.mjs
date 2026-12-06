import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
const component = readFileSync(resolve(import.meta.dirname, '../src/components/ConsultationContact.astro'), 'utf8');
const script = component.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const locale of ['zh', 'en']) for (const failure of [false, true]) {
  const dom = new JSDOM(`<div data-consultation-contact data-locale="${locale}"><button>Copy</button><p data-consultation-status></p></div>`, { runScripts: 'outside-only' });
  let copied;
  Object.defineProperty(dom.window.navigator, 'clipboard', { value: { writeText: async (value) => { if (failure) throw Error('denied'); copied=value; } } });
  dom.window.eval(script); dom.window.document.querySelector('button').click();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(copied, failure ? undefined : '15290810236');
  const message=dom.window.document.querySelector('[data-consultation-status]').textContent;
  assert(message.includes('15290810236'));
  assert(message.includes(failure ? (locale==='zh'?'手动复制':'manually') : (locale==='zh'?'已复制':'Copied')));
  dom.window.close();
}
const root=resolve(import.meta.dirname, '../dist');
for(const lang of ['zh','en']) for(const slug of ['', '/competitive-analysis-consulting','/ai-saas-go-to-market-consulting','/open-source-growth-consulting','/ai-brand-voice-system']) {
  const h=readFileSync(`${root}/${lang}/services${slug}/index.html`,'utf8');
  assert(h.includes('15290810236')); assert(h.includes('data-copy-consultation'));
  assert(!h.includes('tel:15290810236')); assert(!h.includes('weixin://'));
}
console.log('PASS: bilingual clipboard success/failure, visible manual fallback, all ten service routes, no unsupported deep links');
