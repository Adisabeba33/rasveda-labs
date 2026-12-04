/** Browser QA only. Install runtime outside this static-site checkout; see M02 report. */
import {createRequire} from 'node:module';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {mkdir, writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const runtime=process.env.OBSIDIAN_QA_RUNTIME;
if(!runtime) throw Error('Set OBSIDIAN_QA_RUNTIME to a separate directory with playwright-core and @sparticuz/chromium installed.');
const require=createRequire(resolve(runtime,'qa-loader.cjs'));
const {default:chromium}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);
const {chromium:playwright}=require('playwright-core');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const foundation=process.argv.includes('--foundation');
const output=resolve(root,'docs/redesign/screenshots',foundation?'m01':'m02');
await mkdir(output,{recursive:true});
const browser=await playwright.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:true});
const report={browser:browser.version(),transport:'file:// local static source; independent HTTP preview checked separately',viewports:[],interactions:[]};
try {
 const dimensions=foundation?[[1440,960],[1920,1080],[393,852],[430,932]]:[[1024,900],[1280,900],[1440,960],[1920,1080],[768,1024],[1024,768],[360,800],[375,812],[393,852],[414,896],[430,932]];
 for(const [width,height] of dimensions){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
  const page=await context.newPage();
  const errors=[],failed=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));
  await page.goto(pathToFileURL(resolve(root,foundation?'redesign/foundation.html':'index.html')).href,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,fonts:Array.from(document.fonts).map(f=>({family:f.family,status:f.status,weight:f.weight,style:f.style})),brokenEager:Array.from(document.images).filter(i=>i.loading!=='lazy'&&(!i.complete||!i.naturalWidth)).map(i=>i.src),heroSource:document.querySelector('.hero__art img')?.currentSrc,hero:document.querySelector('.hero')?.getBoundingClientRect().toJSON(),heading:document.querySelector('h1')?.getBoundingClientRect().toJSON(),paragraph:document.querySelector('.hero__lead')?.getBoundingClientRect().toJSON(),button:document.querySelector('.hero__button')?.getBoundingClientRect().toJSON(),eyebrow:document.querySelector('.hero .eyebrow')?.getBoundingClientRect().toJSON()}));
  assert.equal(metrics.scrollWidth,metrics.clientWidth,`overflow at ${width}`);
  assert.deepEqual(metrics.brokenEager,[],`broken image at ${width}`);
  assert.deepEqual(errors,[],`page errors at ${width}`);
  if(!foundation) assert.equal((await page.locator('h1').textContent()).replace(/\s+/g,' ').trim(),'Where intelligence meets imagination.');
  assert.deepEqual(failed,[],`failed local assets at ${width}`);
  assert(metrics.fonts.every(f=>f.status!=='error'),`font loading failure at ${width}`);
  assert(await page.evaluate(family=>document.fonts.check(`400 24px "${family}"`)&&document.fonts.check(`italic 400 24px "${family}"`)&&document.fonts.check('400 16px "Obsidian Sans"'),foundation?'Obsidian Serif':'Obsidian Display'),`required font not ready at ${width}`);
  if(foundation||[1440,1920,393,430,1024].includes(width)){
   await page.screenshot({path:resolve(output,`${foundation?'foundation':'home'}-${width}${height===768?'-landscape':''}.jpg`),type:'jpeg',quality:90});
   if(!foundation&&width>=1024&&height!==768) await page.screenshot({path:resolve(output,`hero-${width}.jpg`),type:'jpeg',quality:92,clip:{x:0,y:0,width,height:Math.ceil(metrics.hero.height)}});
  }
  report.viewports.push({width,height,metrics,pageErrors:errors,failedRequests:failed});
  if(!foundation&&width===393){
   await page.keyboard.press('Tab');
   assert.equal(await page.locator(':focus').innerText(),'Skip to content');
   await page.keyboard.press('Enter');assert(page.url().endsWith('#main'));
   report.interactions.push('Keyboard skip link reaches main');
   const menu=page.getByRole('button',{name:'Menu',exact:true});
   await menu.click();
   assert.equal(await menu.getAttribute('aria-expanded'),'true');
   await page.waitForFunction(()=>document.activeElement===document.querySelector('#nav-menu a'),null,{polling:50,timeout:3000});
   assert.equal(await page.locator(':focus').innerText(),'Portfolio');
   await page.keyboard.press('Shift+Tab');
   assert(await menu.evaluate(el=>el===document.activeElement));
   await page.keyboard.press('Shift+Tab');
   assert.equal(await page.locator(':focus').innerText(),'Contact');
   await page.keyboard.press('Tab');assert(await menu.evaluate(el=>el===document.activeElement));
   await page.keyboard.press('Escape');
   assert.equal(await menu.getAttribute('aria-expanded'),'false');
   assert(await menu.evaluate(el=>el===document.activeElement));
   assert.equal(await page.locator('#nav-menu').evaluate(el=>getComputedStyle(el).visibility),'hidden');
   report.interactions.push('Mobile menu opens, focus cycles, Escape closes and restores toggle focus');
   await menu.click();
   await page.locator('#nav-menu').getByRole('link',{name:'Portfolio',exact:true}).click();
   assert(page.url().endsWith('#brands'));assert.equal(await menu.getAttribute('aria-expanded'),'false');
   report.interactions.push('Mobile portfolio link closes menu and reaches preserved portfolio');
   await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
   await page.getByRole('link',{name:'Explore our work',exact:true}).click();
   assert(page.url().endsWith('#brands'));
   report.interactions.push('Hero action reaches existing portfolio');
   await page.emulateMedia({reducedMotion:'reduce'});
   const duration=await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--obs-duration').trim());
   assert.equal(duration,'0ms');report.interactions.push('Reduced motion token resolves to 0ms');
  }
  await context.close();
 }
 if(!foundation){
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:852}});
  const page=await context.newPage();await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'load'});
  const nojs=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth,menu:getComputedStyle(document.querySelector('#nav-menu')).visibility,hero:getComputedStyle(document.querySelector('h1')).opacity}));
  assert.equal(nojs.scroll,nojs.width);assert.equal(nojs.menu,'visible');assert.equal(nojs.hero,'1');
  report.noJavaScript=nojs;await context.close();
 }
 await writeFile(resolve(output,'checks.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({browser:report.browser,viewports:report.viewports.length,interactions:report.interactions,output}));
} finally {await browser.close();}
