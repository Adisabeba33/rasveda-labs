/** Browser QA only. Install runtime outside this static-site checkout; see M02 report. */
import {createRequire} from 'node:module';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {mkdir, writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const runtime=process.env.OBSIDIAN_QA_RUNTIME;
if(!runtime) throw Error('Set OBSIDIAN_QA_RUNTIME to a separate directory with playwright-core and @sparticuz/chromium installed.');
const require=createRequire(resolve(runtime,'qa-loader.cjs'));
const {default:chromium}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);
const {chromium:playwright}=require('playwright-core');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const foundation=process.argv.includes('--foundation');
const output=resolve(root,'docs/redesign/screenshots',foundation?'m01':(process.env.OBSIDIAN_QA_MILESTONE||'m04'));
await mkdir(output,{recursive:true});
const browser=await playwright.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:true});
const report={browser:browser.version(),transport:'file:// local static source; independent HTTP preview checked separately',viewports:[],interactions:[],heroComparisons:[]};
const settleMotion = page => page.evaluate(async () => {
 await new Promise(requestAnimationFrame);
 await Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {})));
});
try {
 const dimensions=foundation?[[1440,960],[1920,1080],[393,852],[430,932]]:[[1024,900],[1280,900],[1440,960],[1920,1080],[768,1024],[1024,768],[360,800],[375,812],[393,852],[414,896],[430,932]];
 for(const [width,height] of dimensions){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
  const page=await context.newPage();
  const errors=[],failed=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));
  await page.goto(pathToFileURL(resolve(root,foundation?'redesign/foundation.html':'index.html')).href,{waitUntil:'networkidle'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(['400 24px "Obsidian Display"','italic 400 24px "Obsidian Display"','400 16px "Obsidian Sans"'].map(font=>document.fonts.load(font)));});
  const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,fonts:Array.from(document.fonts).map(f=>({family:f.family,status:f.status,weight:f.weight,style:f.style})),brokenEager:Array.from(document.images).filter(i=>i.loading!=='lazy'&&(!i.complete||!i.naturalWidth)).map(i=>i.src),heroSource:document.querySelector('.hero__art img')?.currentSrc,hero:document.querySelector('.hero')?.getBoundingClientRect().toJSON(),heading:document.querySelector('h1')?.getBoundingClientRect().toJSON(),paragraph:document.querySelector('.hero__lead')?.getBoundingClientRect().toJSON(),button:document.querySelector('.hero__button')?.getBoundingClientRect().toJSON(),eyebrow:document.querySelector('.hero .eyebrow')?.getBoundingClientRect().toJSON()}));
  assert.equal(metrics.scrollWidth,metrics.clientWidth,`overflow at ${width}`);
  assert.deepEqual(metrics.brokenEager,[],`broken image at ${width}`);
  assert.deepEqual(errors,[],`page errors at ${width}`);
  if(!foundation) assert.equal((await page.locator('h1').textContent()).replace(/\s+/g,' ').trim(),'Where intelligence meets imagination.');
  assert.deepEqual(failed,[],`failed local assets at ${width}`);
  assert(metrics.fonts.every(f=>f.status!=='error'),`font loading failure at ${width}`);
  assert(await page.evaluate(family=>document.fonts.check(`400 24px "${family}"`)&&document.fonts.check(`italic 400 24px "${family}"`)&&document.fonts.check('400 16px "Obsidian Sans"'),foundation?'Obsidian Serif':'Obsidian Display'),`required font not ready at ${width}`);
  if(!foundation){
   assert.equal(await page.locator('.exhibit').count(),13);
   for(const image of await page.locator('.exhibit__art,.direction img,.lab-craft img,.lab-next img').all()){if(await image.isVisible()){await image.scrollIntoViewIfNeeded();await image.evaluate(img=>img.decode());}}
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  }
  if(foundation||[1440,1920,393,430,1024].includes(width)){
   await settleMotion(page);await page.screenshot({path:resolve(output,`${foundation?'foundation':'home'}-${width}${height===768?'-landscape':''}.jpg`),type:'jpeg',quality:90});
   if(!foundation&&width>=1024&&height!==768) {
    await settleMotion(page);await page.screenshot({path:resolve(output,`hero-${width}.jpg`),type:'jpeg',quality:92,clip:{x:0,y:0,width,height:Math.ceil(metrics.hero.height)}});
    const prior=await import('node:fs/promises').then(fs=>fs.readFile(resolve(root,`docs/redesign/screenshots/m02/hero-${width}.jpg`)));
    // JPEG/compositor subpixel rounding can change encoded bytes without a layout change.
    const comparison=JSON.parse(execFileSync('python3',['-c',
      'from PIL import Image,ImageChops,ImageStat; import sys,json; a=Image.open(sys.argv[1]).convert("RGB"); b=Image.open(sys.argv[2]).convert("RGB"); assert a.size==b.size; d=ImageChops.difference(a,b); v=[max(p) for p in d.get_flattened_data()]; print(json.dumps({"meanDelta":max(ImageStat.Stat(d).mean),"strongPixelFraction":sum(p>16 for p in v)/len(v)}))',
      resolve(root,`docs/redesign/screenshots/m02/hero-${width}.jpg`),resolve(output,`hero-${width}.jpg`)],{encoding:'utf8'}));
    assert(comparison.meanDelta<.1&&comparison.strongPixelFraction<.0002,`approved hero visually changed at ${width}: ${JSON.stringify(comparison)}`);
    report.heroComparisons.push({width,...comparison});
   }
   if(!foundation){
    await page.locator('#brands').scrollIntoViewIfNeeded();
    await settleMotion(page);await page.screenshot({path:resolve(output,`portfolio-${width}${height===768?'-landscape':''}.jpg`),type:'jpeg',quality:90});
    if([1024,1440,1920].includes(width)&&height!==768){
     await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
     const end=await page.locator('.selected-work__grid--featured').evaluate(el=>el.getBoundingClientRect().bottom+window.scrollY);
     await settleMotion(page);await page.screenshot({path:resolve(output,`selected-${width}.jpg`),type:'jpeg',quality:90,fullPage:true,clip:{x:0,y:0,width,height:Math.ceil(end+32)}});
    }
   }
  }
  if(!foundation&&[393,430].includes(width)) {
   for(const [name,selector] of [['our-work','#our-work'],['featured','#brands'],['craft','#approach'],['next','#contact']]) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    for(const img of await page.locator(selector+' img').all()) await img.evaluate(el=>el.decode());
    const box=await page.locator(selector).boundingBox();
    await settleMotion(page);await page.screenshot({path:resolve(output,`${name}-${width}.jpg`),type:'jpeg',quality:92,fullPage:true,clip:{x:0,y:Math.round(box.y+await page.evaluate(()=>scrollY)),width,height:Math.ceil(box.height)}});
   }
  }
  report.viewports.push({width,height,metrics,pageErrors:errors,failedRequests:failed});
  if(!foundation&&width===393){
   await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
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
   for (const link of await page.locator('[data-direction]').all()) {
    const domain=await link.getAttribute('data-direction');await link.click();
    const visible=page.locator('.exhibit:not([hidden])'); assert((await visible.count())>0);
    for(const el of await visible.all()) assert.equal(await el.getAttribute('data-domain'),domain);
    assert.equal(await link.getAttribute('aria-current'),'true');
    await page.getByRole('button',{name:'Show all projects',exact:true}).click();
    assert.equal(await visible.count(),13);
   }
   report.interactions.push('All six category filters and Show all work; thirteen projects including Rooftop Open and Toolbox');
   await page.locator('.mobile-chapters a[href="#philosophy"]').click();
   assert(await page.locator('.company-background').evaluate(el=>el.open));
   assert(await page.locator('#philosophy').isVisible());
   report.interactions.push('Preserved About anchor opens company disclosure');
   assert((await page.getByRole('link',{name:'Pitch us',exact:true}).last().getAttribute('href')).startsWith('mailto:rasvedalabs@gmail.com?subject='));
   assert((await page.getByRole('link',{name:'Join the Lab',exact:true}).getAttribute('href')).startsWith('mailto:rasvedalabs@gmail.com?subject='));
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
 if(!foundation){
  report.projectRoutes=[];
  for(const slug of ['pulse-azimuth','arithmos']){
   const context=await browser.newContext({viewport:{width:393,height:852}});const page=await context.newPage();
   await page.goto(pathToFileURL(resolve(root,`brands/${slug}.html`)).href,{waitUntil:'networkidle'});
   for(const img of await page.locator('.product-intro img,.product-gallery img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),393);
   assert(await page.locator('h1').innerText());
   await page.getByRole('link',{name:'Back to the portfolio',exact:true}).click();
   assert(page.url().endsWith('#brands'));
   report.projectRoutes.push({slug,images:'loaded',overflow:false,returnLink:'passed'});await context.close();
  }
 }
 await writeFile(resolve(output,'checks.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({browser:report.browser,viewports:report.viewports.length,interactions:report.interactions,output}));
} finally {await browser.close();}
