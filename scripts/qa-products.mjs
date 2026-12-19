/** M05 product acceptance. External runtime only; no site dependencies. */
import {createRequire} from 'node:module';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const runtime=process.env.OBSIDIAN_QA_RUNTIME;if(!runtime)throw Error('Set external OBSIDIAN_QA_RUNTIME');
const require=createRequire(resolve(runtime,'qa-loader.cjs'));const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const {chromium}=require('playwright-core');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),out=resolve(root,'docs/redesign/screenshots',process.env.OBSIDIAN_QA_MILESTONE||'m05',...(process.env.OBSIDIAN_QA_MILESTONE?['products']:[]));await mkdir(out,{recursive:true});
const catalog=JSON.parse(await readFile(resolve(root,'docs/redesign/portfolio-catalog.json'),'utf8'));
const browser=await chromium.launch({args:c.args,executablePath:await c.executablePath(),headless:true});
const report={browser:browser.version(),transport:'Actual file:// static source; HTTP preview checked separately',pages:[],interactions:[],noJavaScript:[]};
const settleMotion = page => page.evaluate(async () => {
 await new Promise(requestAnimationFrame);
 await Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {})));
});
try{
 for(const item of catalog.filter(item=>!process.argv.includes('--only-ingredients')||item.key==='ingredients')){
  for(const [width,height] of (process.argv.includes('--refresh-captures')?[[393,852],[430,932],[1440,960],[1920,1080]]:[[360,800],[375,812],[393,852],[414,896],[430,932],[768,1024],[1024,768],[1024,900],[1280,900],[1440,960],[1920,1080]])){
   const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});const page=await context.newPage();const errors=[],failed=[];
   page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>failed.push(r.url()));
   await page.goto(pathToFileURL(resolve(root,`brands/${item.slug}.html`)).href,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('h1').innerText(),item.name);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,`${item.slug} overflow ${width}`);
   for(const image of await page.locator('.product-intro img,.product-gallery img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(i=>i.decode());}
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   if([393,430].includes(width)||([1440,1920].includes(width)&&['azimuth','arithmos','breaker','rooftop-open','ingredients'].includes(item.key))){
    await settleMotion(page);await page.screenshot({path:resolve(out,`${item.slug}-${width}.jpg`),type:'jpeg',quality:92});
    if(item.key==='azimuth'&&[393,430].includes(width)){
     const end=await page.locator('.product-gallery').evaluate(el=>el.getBoundingClientRect().bottom+scrollY);
     await settleMotion(page);await page.screenshot({path:resolve(out,`${item.slug}-gallery-${width}.jpg`),type:'jpeg',quality:92,fullPage:true,clip:{x:0,y:0,width,height:Math.ceil(end)}});
    }
   }
   // The retained narrative must work when opened, including old fragments/assets.
   if(width===360){
    await page.locator('.product-story>summary').click();
    for(const image of await page.locator('.story-content img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(i=>i.decode());}
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,`${item.slug} expanded story overflow`);
   }
   assert.deepEqual(errors,[],`${item.slug} JS errors`);assert.deepEqual(failed,[],`${item.slug} requests`);
   report.pages.push({slug:item.slug,width,height,overflow:false,assets:'decoded',errors});
   if(width===393){
    const menu=page.locator('.product-menu>summary');await menu.click();assert(await page.getByRole('navigation',{name:'Product navigation'}).isVisible());await page.keyboard.press('Escape');assert(!(await page.getByRole('navigation',{name:'Product navigation'}).isVisible()));
    const images=page.locator('.gallery-image');const count=await images.count();
    if(count){
     await images.first().click();const dialog=page.locator('.image-viewer');assert(await dialog.isVisible());
     assert(await dialog.locator('img').evaluate(i=>i.decode().then(()=>i.naturalWidth>0)));
     const first=await dialog.locator('img').getAttribute('src');
     await page.keyboard.press('Tab');assert(await page.locator(':focus').evaluate(el=>!!el.closest('dialog')));
     if(count>1){await page.keyboard.press('ArrowRight');assert.notEqual(await dialog.locator('img').getAttribute('src'),first);await page.keyboard.press('ArrowLeft');assert.equal(await dialog.locator('img').getAttribute('src'),first);}
     await page.keyboard.press('Escape');assert(!(await dialog.isVisible()));assert(await images.first().evaluate(el=>el===document.activeElement));
     report.interactions.push(`${item.slug}: real image viewer, keyboard/Escape/focus restoration`);
    }
    await page.getByRole('link',{name:'Back to the portfolio',exact:true}).last().click();assert(page.url().endsWith('#brands'));assert.equal(await page.locator('.exhibit').count(),13);
    report.interactions.push(`${item.slug}: menu and return to thirteen projects`);
   }
   await context.close();
  }
 }
 for(const slug of ['pulse-azimuth','arithmos','pulse-breaker','rooftop-open','soma']){
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:852}});const p=await context.newPage();await p.goto(pathToFileURL(resolve(root,`brands/${slug}.html`)).href,{waitUntil:'load'});
  await p.locator('.product-story>summary').click();assert(await p.locator('.story-content').isVisible());
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),393);
  if(await p.locator('.gallery-image').count())assert((await p.locator('.gallery-image').first().getAttribute('href')).includes('../'));
  report.noJavaScript.push({slug,story:'accessible',imageLink:'native file link where available',overflow:false});await context.close();
 }
 await writeFile(resolve(out,process.argv.includes('--only-ingredients')?'ingredients-checks.json':process.argv.includes('--refresh-captures')?'capture-checks.json':'checks.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({pages:report.pages.length,interactions:report.interactions.length,noJS:report.noJavaScript.length,out}));
}finally{await browser.close();}
