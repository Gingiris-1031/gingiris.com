import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import ts from 'typescript';
const source=readFileSync(resolve(import.meta.dirname,'../src/components/ResourcePackContact.astro'),'utf8');
// Astro compiles TypeScript before the browser receives this script.
const script=ts.transpileModule(source.match(/<script>([\s\S]*?)<\/script>/)[1], {
 compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None }
}).outputText;
for(const locale of ['zh','en'])for(const failure of [false,true]){
 const dom=new JSDOM(`<section data-resource-pack-contact data-locale="${locale}"><button data-copy-pack>Copy</button><p data-pack-status></p></section>`,{runScripts:'outside-only'});
 let copied;
 Object.defineProperty(dom.window.navigator,'clipboard',{value:{writeText:async(value)=>{if(failure)throw Error('denied');copied=value;}}});
 dom.window.eval(script);dom.window.document.querySelector('button').click();await new Promise(r=>setTimeout(r,0));
 assert.equal(copied,failure?undefined:'staywildgrow');const status=dom.window.document.querySelector('[data-pack-status]').textContent;
 assert(status.includes('Wild'));assert(status.includes('staywildgrow'));assert(status.includes(failure?(locale==='zh'?'手动':'manually'):(locale==='zh'?'已复制':'Copied')));dom.window.close();
}
const dist=resolve(import.meta.dirname,'../dist');
for(const lang of ['zh','en']){
 for(const slug of readdirSync(`${dist}/${lang}/insights`,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name)){
  const h=readFileSync(`${dist}/${lang}/insights/${slug}/index.html`,'utf8');assert(h.includes('data-copy-pack'));assert(h.includes('staywildgrow'));assert(h.includes('15290810236'));assert(h.includes(`href="/${lang}/learning#bundle"`));
 }
 const h=readFileSync(`${dist}/${lang}/index.html`,'utf8');assert(h.includes('data-copy-pack'));assert(h.includes('data-copy-consultation'));
 const learning=readFileSync(`${dist}/${lang}/learning/index.html`,'utf8');assert(learning.includes('Wild'));assert(learning.includes('id="bundle"'));
}
console.log('PASS resource purchase: correct Wild copy success/fallback, bilingual homepage and every article, separate Iris consultation ID, catalog destination');
