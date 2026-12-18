import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = 'https://safetechnology.com.br/';
const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try {
  const page = await browser.newPage({javaScriptEnabled:false});
  await page.goto('http://127.0.0.1:3000/');
  const attr = (selector, name) => page.locator(selector).getAttribute(name);
  assert.equal(await attr('link[rel=canonical]', 'href'), base);
  assert.equal(await attr('meta[property="og:url"]','content'), base);
  assert.equal(await attr('meta[property="og:title"]','content'),await page.title());
  const image = new URL(await attr('meta[property="og:image"]','content'));
  assert.equal(image.origin, new URL(base).origin);
  assert.ok((await readFile('dist'+image.pathname)).length);
  assert.equal(await page.locator('h1').count(),1);
  assert.ok(await page.locator('#solucoes').isVisible());
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  const org = data['@graph'].find(item=>item['@type']==='Organization');
  assert.equal(org.url,base);
  assert.equal(org.contactPoint.telephone,'+5579999871940');
  assert.equal(await page.locator('a[href^="https://wa.me/5579999871940?"]').count(),2);
  assert.ok((await readFile('dist/robots.txt','utf8')).includes('Sitemap: '+base+'sitemap.xml'));
  assert.ok((await readFile('dist/sitemap.xml','utf8')).includes('<loc>'+base+'</loc>'));
  console.log('PASS: initial HTML without JS, canonical, social preview, schema, contact links and sitemap.');
} finally { await browser.close(); }
