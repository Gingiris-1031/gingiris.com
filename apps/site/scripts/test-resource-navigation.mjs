import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'../dist');
for(const locale of ['zh','en']) {
  for(const page of ['services','insights','learning']) {
    const html=readFileSync(resolve(root,locale,page,'index.html'),'utf8');
    const menus=[...html.matchAll(/<details\b[^>]*class="service-menu"[^>]*>([\s\S]*?)<\/details>/g)];
    assert.equal(menus.length,3,`${locale}/${page}: three submenus`);
    for(const menu of menus) for(const [,href] of menu[1].matchAll(/href="([^"]+)"/g)) {
      if (href.startsWith('https://')) {
        assert.ok(['https://tools.gingiris.com/', 'https://tools.gingiris.com/tools/'].includes(href), `unexpected external submenu target ${href}`);
        continue;
      }
      const [path,fragment]=href.split('#');
      const target=resolve(root,'.'+path,'index.html');
      assert.ok(existsSync(target),`missing ${href}`);
      if(fragment) assert.ok(readFileSync(target,'utf8').includes(`id="${fragment}"`),`missing anchor ${href}`);
    }
    assert.ok(html.includes('name="main-navigation"'));
    assert.ok(menus[2][1].includes('href="https://tools.gingiris.com/"'));
    assert.ok(menus[2][1].includes('href="https://tools.gingiris.com/tools/"'));
    assert.ok(menus[2][1].includes(locale === 'zh' ? '免费在线工具' : 'Free online tools'));
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer?.includes('href="https://tools.gingiris.com/tools/"'));
    assert.ok(footer?.includes(locale === 'zh' ? '工具与实用资源' : 'Tools and resources'));
  }
  const hub=readFileSync(resolve(root,locale,'services/index.html'),'utf8');
  assert.ok(hub.includes('id="consultation-process"'));
  assert.ok(hub.includes(locale==='zh'?'免费改期一次':'reschedule once free of charge'));
}
console.log('PASS bilingual submenus, existing targets and anchors, hub consultation terms');
