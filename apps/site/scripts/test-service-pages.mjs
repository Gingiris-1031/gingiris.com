import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '../dist');
const slugs = ['competitive-analysis-consulting','ai-saas-go-to-market-consulting','open-source-growth-consulting','ai-brand-voice-system'];
const sitemap = readFileSync(resolve(root,'sitemap.xml'),'utf8');
for (const locale of ['en','zh']) for (const slug of slugs) {
  const path = `/${locale}/services/${slug}`;
  const html = readFileSync(resolve(root,`.${path}/index.html`),'utf8');
  const url = `https://gingiris.com${path}`;
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,path);
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
  assert.equal(canonicals.length,1); assert.ok(canonicals[0][0].includes(`href="${url}"`));
  for (const lang of ['en','zh-CN','x-default']) assert.ok(html.includes(`hreflang="${lang}"`));
  assert.ok(sitemap.includes(`<loc>${url}</loc>`));
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const graph = blocks.flatMap(b=>b['@graph']||[b]);
  for (const type of ['Service','BreadcrumbList','FAQPage']) assert.ok(graph.some(g=>g['@type']===type),type);
  const faq = graph.find(g=>g['@type']==='FAQPage'); assert.equal(faq.mainEntity.length,3);
  assert.equal((html.match(/<details[\s>]/g)||[]).length,6); // three navigation menus + three FAQs
  assert.ok(html.includes('id="consultation-process"'));
  for (const text of locale === 'zh'
    ? ['30分钟800元', '60分钟1500元', '至少提前24小时', '不再额外提供人工书面总结', '单次咨询默认不包含']
    : ['RMB 800', 'RMB 1,500', "at least 24 hours", 'No additional manually written summary', 'What is not included by default']) assert.ok(html.includes(text),`${path}: ${text}`);
  assert.ok(html.includes('id="contact"')); assert.ok(html.includes('staywildgrow'));
  for (const [,href] of html.matchAll(/href="([^"?#]+)(?:[?#][^"]*)?"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    assert.ok(existsSync(resolve(root,`.${href}`)) || existsSync(resolve(root,`.${href}/index.html`)),`${path}: missing ${href}`);
  }
  console.log(`PASS ${path}: canonical, languages, sitemap, schemas, FAQ, CTA, local links`);
}
for (const locale of ['en','zh']) for (const article of ['competitive-analysis-template-startups','competitor-review-evidence-cards','first-100-users-without-paid-ads','launch-budget-planning']) {
  const html=readFileSync(resolve(root,`${locale}/insights/${article}/index.html`),'utf8');
  const slug=article.startsWith('compet')?slugs[0]:slugs[1];
  assert.ok(html.includes(`href="/${locale}/services/${slug}"`));
}
console.log('PASS eight existing article routes link to the matching service intent');
for (const locale of ['en','zh']) for (const article of ['open-source-launch-first-week','train-ai-brand-voice','solo-founder-ai-content-system']) {
  const html=readFileSync(resolve(root,`${locale}/insights/${article}/index.html`),'utf8');
  const target=article==='open-source-launch-first-week'?slugs[2]:slugs[3];
  assert.ok(html.includes(`href="/${locale}/services/${target}"`));
}
console.log('PASS six batch-two article routes link to the matching service intent');
