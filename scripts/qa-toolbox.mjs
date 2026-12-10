/** Focused collection QA. Runtime stays outside the static-site checkout. */
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const runtime=process.env.OBSIDIAN_QA_RUNTIME;
if(!runtime)throw Error('Set OBSIDIAN_QA_RUNTIME to the external Playwright runtime.');
const require=createRequire(resolve(runtime,'qa-loader.cjs'));
const {chromium}=require('playwright-core');
const {default:binary}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);
const base=process.env.TOOLBOX_QA_URL||'http://127.0.0.1:8765/';
const out=resolve(process.env.TOOLBOX_QA_OUTPUT||'docs/redesign/screenshots/toolbox');await mkdir(out,{recursive:true});
const browser=await chromium.launch({args:binary.args,executablePath:await binary.executablePath(),headless:true});
const report={base,browser:browser.version(),viewports:[],flows:[]};
try{
 for(const [width,height] of [[360,800],[375,812],[393,852],[414,896],[430,932],[768,1024],[1024,768],[1280,900],[1440,960],[1920,1080]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
  const page=await context.newPage();page.setDefaultTimeout(10000);console.log('Checking '+width);const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(new URL('brands/toolbox.html',base).href,{waitUntil:'networkidle'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
  assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,`overflow ${width}`);
  assert.equal(await page.locator('.tool-instrument').count(),2);
  assert.equal(await page.locator('#level .product-primary').getAttribute('href'),'https://rasveda-level.vercel.app/');
  assert((await page.locator('#caliber .product-secondary').getAttribute('href')).startsWith('mailto:rasvedalabs@gmail.com?'));
  const badTargets=await page.locator('.product-primary,.product-secondary,.toolbox-index a').evaluateAll(nodes=>nodes.filter(n=>n.getBoundingClientRect().height<44).map(n=>n.textContent));assert.deepEqual(badTargets,[]);
  if([393,430,1440,1920].includes(width))await page.screenshot({path:resolve(out,`toolbox-${width}.jpg`),fullPage:true,type:'jpeg',quality:86});
  report.viewports.push({width,height,overflow:false,instruments:2,images:'decoded',errors});
  if(width===393){
   await page.locator('.toolbox-index a[href="#caliber"]').click();assert(page.url().endsWith('#caliber'));
   await page.locator('.product-menu summary').click();assert(await page.locator('.product-menu').evaluate(e=>e.open));await page.keyboard.press('Escape');assert(!(await page.locator('.product-menu').evaluate(e=>e.open)));
   await page.getByRole('link',{name:'Back to the portfolio',exact:true}).click();assert(page.url().endsWith('#brands'));
   assert.equal(await page.locator('.exhibit').count(),12);assert.equal(await page.locator('.hero__stats dt').first().innerText(),'12');
   await page.locator('[data-direction="navigation"]').click();assert(await page.locator('[data-project="toolbox"]').isVisible());assert.equal(await page.locator('.exhibit:not([hidden])').count(),2);
   await page.getByRole('link',{name:'Explore Rasveda Toolbox instruments',exact:true}).click();assert(page.url().endsWith('/brands/toolbox.html'));
   report.flows.push('Mobile category → Toolbox → Caliber anchor; menu Escape; portfolio return');
  }
  if([393,1440].includes(width)){
   await page.goto(base,{waitUntil:'networkidle'});await page.locator('[data-project="toolbox"]').scrollIntoViewIfNeeded();await page.evaluate(async()=>{await Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{})));});await page.locator('[data-project="toolbox"]').screenshot({path:resolve(out,`portfolio-toolbox-${width}.jpg`),type:'jpeg',quality:90});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  }
  await context.close();
 }
 const c=await browser.newContext({viewport:{width:393,height:852},javaScriptEnabled:false});const p=await c.newPage();await p.goto(new URL('brands/toolbox.html',base).href);assert.equal(await p.locator('.tool-instrument').count(),2);await p.locator('.toolbox-index a[href="#level"]').click();assert(p.url().endsWith('#level'));assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),393);await c.close();report.flows.push('No-JavaScript content and instrument anchors; reduced-motion layout');
 await writeFile(resolve(out,'checks.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await browser.close();}
