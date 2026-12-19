/** Finite motion acceptance; external Playwright runtime, no site dependency. */
import {createRequire} from 'node:module';import {pathToFileURL,fileURLToPath} from 'node:url';import {resolve,dirname} from 'node:path';import {writeFile,mkdir} from 'node:fs/promises';import assert from 'node:assert/strict';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),runtime=process.env.OBSIDIAN_QA_RUNTIME;if(!runtime)throw Error('External QA runtime required');
const require=createRequire(resolve(runtime,'qa-loader.cjs'));const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const {chromium}=require('playwright-core');const browser=await chromium.launch({args:c.args,executablePath:await c.executablePath()});
const report={browser:browser.version(),cases:[]};
const out=resolve(root,'docs/redesign/screenshots/m06');await mkdir(out,{recursive:true});
try{
 for(const [width,height] of [[393,852],[1440,960]])for(const reducedMotion of ['no-preference','reduce']){
  const context=await browser.newContext({viewport:{width,height},reducedMotion});
  await context.addInitScript(()=>{window.motionCalls=[];const original=Element.prototype.animate;Element.prototype.animate=function(frames,options){window.motionCalls.push({className:this.className,frames,options});return original.call(this,frames,options);};});
  const page=await context.newPage();await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
  const heroBefore=await page.locator('.hero').boundingBox();
  const target=width===393?'.direction':'.exhibit';await page.locator(target).first().scrollIntoViewIfNeeded();
  await page.evaluate(()=>new Promise(requestAnimationFrame));
  if(reducedMotion==='no-preference'){
   await page.waitForFunction(()=>window.motionCalls.length>0);
   const calls=await page.evaluate(()=>window.motionCalls);
   assert(calls.every(c=>c.frames.every(f=>Object.keys(f).every(k=>k==='opacity'))));
   assert(calls.every(c=>c.options.duration===360&&!c.options.iterations));
   assert(calls.every(c=>!String(c.className).includes('hero')));
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.waitForFunction(()=>document.getAnimations().length===0);
   const count=await page.evaluate(()=>window.motionCalls.length);await page.locator('#approach').scrollIntoViewIfNeeded();await page.evaluate(()=>new Promise(requestAnimationFrame));assert.equal(await page.evaluate(()=>window.motionCalls.length),count);
   report.cases.push({width,reducedMotion,reveals:'opacity only, finite, no Hero',dynamicReduction:'active effects cancelled and new reveals suppressed'});
  }else{
   assert.equal(await page.evaluate(()=>window.motionCalls.length),0);
   for(const selector of ['.exhibit','.direction','#approach','.lab-next__copy']){
    const el=page.locator(selector).first();if(await el.isVisible()){await el.scrollIntoViewIfNeeded();assert.equal(await el.evaluate(e=>getComputedStyle(e).opacity),'1');}
   }
   assert.equal(await page.evaluate(()=>document.getAnimations().length),0);
   report.cases.push({width,reducedMotion,activeAnimations:0,content:'visible'});
  }
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));const heroAfter=await page.locator('.hero').boundingBox();assert.equal(heroBefore.width,heroAfter.width);assert.equal(heroBefore.height,heroAfter.height);
  await context.close();
 }
 for(const mode of ['no-js','no-observer','no-animate']){
  const context=await browser.newContext({viewport:{width:393,height:852},javaScriptEnabled:mode!=='no-js'});
  if(mode==='no-observer')await context.addInitScript(()=>{delete window.IntersectionObserver;});
  if(mode==='no-animate')await context.addInitScript(()=>{Element.prototype.animate=undefined;});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
  await page.locator('#brands').scrollIntoViewIfNeeded();assert.equal(await page.locator('.exhibit').first().evaluate(e=>getComputedStyle(e).opacity),'1');assert.equal(await page.locator('.exhibit').count(),13);assert.deepEqual(errors,[]);report.cases.push({mode,content:'thirteen visible projects',errors});await context.close();
 }
 for(const reducedMotion of ['no-preference','reduce']){
  const context=await browser.newContext({viewport:{width:393,height:852},reducedMotion});const page=await context.newPage();await page.goto(pathToFileURL(resolve(root,'brands/ingredients.html')).href,{waitUntil:'networkidle'});
  assert.equal(await page.locator('.gallery-image').count(),3);await page.locator('.gallery-image').first().click();assert(await page.locator('dialog').isVisible());
  if(reducedMotion==='reduce')assert.equal(await page.locator('dialog').evaluate(e=>getComputedStyle(e).animationName),'none');
  await page.keyboard.press('ArrowRight');await page.locator('dialog img').evaluate(i=>i.decode());await page.keyboard.press('Escape');assert(await page.locator('.gallery-image').first().evaluate(e=>e===document.activeElement));
  report.cases.push({page:'Ingredient.help',reducedMotion,realImages:3,viewer:'arrow keys, Escape, focus restored'});await context.close();
 }
 for(const reducedMotion of ['no-preference','reduce']){
  const context=await browser.newContext({viewport:{width:1440,height:960},reducedMotion});const page=await context.newPage();await page.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
  const exhibit=page.locator('.exhibit').first();await exhibit.scrollIntoViewIfNeeded();const before=await exhibit.boundingBox();await exhibit.locator('.exhibit__link').hover();
  const arrow=exhibit.locator('.exhibit__link svg');
  if(reducedMotion==='no-preference')await page.waitForFunction(()=>getComputedStyle(document.querySelector('.exhibit:hover .exhibit__link svg')).transform!=='none');
  else assert.equal(await arrow.evaluate(e=>getComputedStyle(e).transform),'none');
  const after=await exhibit.boundingBox();assert.equal(before.width,after.width);assert.equal(before.height,after.height);
  report.cases.push({reducedMotion,hover:'arrow response with fixed exhibition bounds; reduced mode suppresses transform'});await context.close();
 }
 const touch=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});const touchPage=await touch.newPage();await touchPage.goto(pathToFileURL(resolve(root,'index.html')).href,{waitUntil:'networkidle'});
 assert.equal(await touchPage.evaluate(()=>matchMedia('(hover:hover) and (pointer:fine)').matches),false);
 report.cases.push({input:'touch emulation',hover:'desktop photographic zoom disabled by input media query'});await touch.close();
 await writeFile(resolve(out,'motion-checks.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({motionCases:report.cases.length,out}));
}finally{await browser.close();}
