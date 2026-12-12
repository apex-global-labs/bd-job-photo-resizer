import { chromium } from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='http://127.0.0.1:4173';
const xml=fs.readFileSync('sitemap.xml','utf8');
const urls=[...xml.matchAll(/<loc>(.*?)<\\/loc>/g)].map(m=>m[1]);
assert.ok(urls.length>=12,'sitemap should list the homepage, tools and policy pages');
for(const url of urls){const path=new URL(url).pathname.replace('/bd-job-photo-resizer/','')||'index.html';assert.ok(fs.existsSync(path),`Missing sitemap file: ${path}`)}
for(const file of ['index.html','photo-resizer.html','signature-resizer.html','photo-compressor.html','signature-compressor.html','image-converter.html','passport-photo.html','custom-image-resizer.html','about.html','contact.html','privacy.html','terms.html','guides/photo-requirements.html','guides/photo-requirements-bn.html']){const html=fs.readFileSync(file,'utf8');assert.match(html,/<title>/,`${file} missing title`);assert.match(html,/name="description"/,`${file} missing description`)}
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(base+'/index.html');
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/pS8AAAAASUVORK5CYII=','base64');
 await page.locator('#fileInput').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:png});
 await page.getByText('Image ready. Adjust settings and resize.').waitFor({timeout:5000});
 await page.locator('#processBtn').click();
 await page.locator('#outDimensions').getByText('300 × 300 px').waitFor({timeout:5000});
 assert.ok(await page.locator('#downloadBtn').getAttribute('href'));
 await page.locator('#preset').selectOption('signature');
 await page.locator('#processBtn').click();
 await page.locator('#outDimensions').getByText('300 × 80 px').waitFor();
 await page.locator('#preset').selectOption('custom');
 await page.locator('#width').fill('120'); await page.locator('#height').fill('80');
 await page.locator('#format').selectOption('image/webp');
 await page.locator('#processBtn').click();
 await page.locator('#outDimensions').getByText('120 × 80 px').waitFor();
 assert.equal(await page.locator('#outFormat').textContent(),'WEBP');
 await page.locator('#langBtn').click();
 assert.equal(await page.locator('html').getAttribute('lang'),'bn');
 assert.match(await page.locator('h1').textContent(),/চাকরির/);
 await page.locator('#resetBtn').click();
 assert.equal(await page.locator('#processBtn').isDisabled(),true);
 const widths=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,inner:innerWidth}));
 assert.ok(widths.scroll<=widths.inner+2,'mobile layout must not overflow horizontally');
 console.log('PASS: sitemap, SEO metadata, photo preset, signature preset, custom dimensions, WebP conversion, Bengali switch, reset, mobile overflow');
}finally{await browser.close()}
