/** Run against the served static build with Playwright installed outside the site. */
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const require = createRequire(resolve(process.env.OBSIDIAN_QA_RUNTIME || '.', 'qa-loader.cjs'));
const { chromium } = require('playwright-core');
const base = process.env.ROOFTOP_QA_URL || 'http://127.0.0.1:8765/';
const out = resolve(process.env.ROOFTOP_QA_OUTPUT || 'docs/redesign/screenshots/rooftop-open');
const prototype = 'https://rally-edge-pied.vercel.app/';
const sizes = [[320,680],[360,800],[375,812],[393,852],[414,896],[430,932],[760,980],
  [768,1024],[900,700],[1024,768],[1280,900],[1440,960],[1920,1080]];
await mkdir(out, { recursive:true });
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH });
const report = { browser:browser.version(), viewports:[], interactions:[] };
const capture = (el, name) => el.screenshot({ path:resolve(out, name + '.jpg'), type:'jpeg', quality:85 });
const widthOfPage = page => page.evaluate(() => document.documentElement.scrollWidth);
async function checkShots(page, touch) {
  const study = page.getByRole('radiogroup', { name:'Compare two swipes from above' });
  const drive = study.getByRole('radio', { name:'Straight swipe' });
  const spin = study.getByRole('radio', { name:'Curved swipe' });
  const check = async (active, inactive) => {
    for (const container of ['svg','.shot-caption']) {
      assert(await study.locator(container + ' .' + active + '-path').isVisible());
      assert(await study.locator(container + ' .' + inactive + '-path').isHidden());
    }
  };
  assert(await spin.isChecked());
  await check('spin','drive');
  const initial = await study.boundingBox();
  if (touch) await study.locator('label[for="shot-drive"]').tap();
  else {
    await spin.focus();
    await page.keyboard.press('ArrowLeft');
  }
  assert(await drive.isChecked());
  await check('drive','spin');
  assert.equal((await study.boundingBox()).height, initial.height);
  if (touch) await study.locator('label[for="shot-spin"]').tap();
  else await page.keyboard.press('ArrowRight');
  assert(await spin.isChecked());
  await check('spin','drive');
}
try {
  for (const [width,height] of sizes) {
    const page = await browser.newPage({ viewport:{width,height}, hasTouch:width<=760, reducedMotion:'reduce' });
    const errors = [];
    page.setDefaultTimeout(9000);
    page.on('pageerror', e => errors.push(String(e)));
    page.on('response', r => { if(r.status()>=400) errors.push(r.url()); });
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const tile = page.locator('#rooftop-open');
    assert.equal(await page.locator('.exhibit').count(), 13);
    assert.equal(await page.locator('.hero__stats dt').first().textContent(), '13');
    assert.equal(await page.locator('.footer-directory a[href="' + prototype + '"]').count(), 1);
    await tile.scrollIntoViewIfNeeded();
    await tile.locator('img').evaluate(i => i.decode());
    assert.equal(await widthOfPage(page), width);
    const record = [393,430,1440,1920].includes(width);
    if (record) await capture(tile, 'portfolio-' + width);
    if (width === 393) {
      for (const link of await page.locator('[data-direction]').all()) {
        await link.click();
        assert.equal(await tile.isVisible(), (await link.getAttribute('data-direction')) === 'entertainment');
        await page.locator('#portfolio-show-all').click();
        assert.equal(await page.locator('.exhibit:visible').count(), 13);
      }
      await page.locator('[data-direction="entertainment"]').click();
      assert.deepEqual(await page.locator('.exhibit:visible').evaluateAll(nodes => nodes.map(n=>n.dataset.project)), ['breaker','rooftop-open']);
      report.interactions.push('Six filters, reset and both games');
    }
    if (width <= 760) {
      const box = await tile.boundingBox();
      await tile.tap({ position:{ x:box.width * .75, y:box.height * .45 } });
    } else await tile.locator('a').click();
    await page.waitForURL('**/brands/rooftop-open.html');
    assert.equal(await page.locator('h1').innerText(), 'Rooftop Open');
    assert.equal(await page.locator('.gallery-image').count(), 5);
    assert.equal(await page.locator('.product-primary').count(), 2);
    for (const a of await page.locator('.product-primary').all()) {
      assert.equal(await a.getAttribute('href'), prototype);
      assert.equal(await a.getAttribute('target'), '_blank');
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()));
    });
    assert.equal(await widthOfPage(page), width);
    const small = await page.locator('a:visible,summary:visible,button:visible,.shot-compare label:visible').evaluateAll(nodes =>
      nodes.filter(n=>n.getBoundingClientRect().height < 44).map(n=>n.textContent));
    assert.deepEqual(small, [], 'Targets at width ' + width);
    if (record) await page.screenshot({ path:resolve(out,'product-' + width + '.jpg'), fullPage:true, type:'jpeg', quality:85 });
    await page.locator('.product-secondary').click();
    assert(page.url().endsWith('#interface'));
    await page.locator('.gallery-image').first().click();
    const dialog = page.locator('dialog[open]');
    for (let i=0; i<5; i++) {
      const figure = page.locator('.gallery-image').nth(i);
      assert.equal(await dialog.locator('img').getAttribute('src'), await figure.evaluate(link => link.href));
      assert.equal(await dialog.locator('figcaption').textContent(), await figure.getAttribute('data-caption'));
      assert.deepEqual(await dialog.locator('img').evaluate(async img => {
        await img.decode();
        return [img.naturalWidth,img.naturalHeight];
      }), [860,1864]);
      if (width<=760) await dialog.locator('.viewer-next').tap();
      else await page.keyboard.press('ArrowRight');
    }
    await page.keyboard.press('Escape');
    await page.locator('dialog').waitFor({state:'hidden'});
    await checkShots(page, width <= 760);
    for (const mode of ['classic','arcade']) {
      assert.equal(await page.locator('#' + mode + ' li:visible').count(), 4);
    }
    assert.match(await page.locator('#classic').innerText(), /Power Serve/);
    assert.match(await page.locator('#arcade').innerText(), /20 coins and 20 XP/);
    assert.match(await page.locator('#arcade').innerText(), /Arcade Cup/);
    await page.locator('.product-story summary').click();
    assert.equal(await widthOfPage(page), width);
    await page.locator('.product-back').click();
    await page.waitForURL('**/index.html#rooftop-open');
    assert(await tile.isVisible());
    assert.deepEqual(errors, []);
    report.viewports.push({ width,height, screenshots:5, overflow:false, errors });
    await page.close();
  }
  report.interactions.push('Card opens, both Play links, screenshots, touch or keyboard navigation, Escape, career disclosure and return');
  report.interactions.push('Classic and Arcade guides, swipe comparison by keyboard and touch with stable caption height');
  const page = await browser.newPage({ viewport:{width:393,height:852}, javaScriptEnabled:false });
  await page.goto(new URL('brands/rooftop-open.html',base).href);
  await page.evaluate(() => document.fonts.ready);
  await checkShots(page, false);
  await page.keyboard.press('Tab');
  assert(await page.locator('.product-story summary').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Enter');
  assert(await page.locator('.story-content').isVisible());
  assert.equal(await page.locator('.gallery-image[href]').count(), 5);
  assert.equal(await page.locator('.product-primary').first().getAttribute('href'), prototype);
  report.interactions.push('No-JS links, shot comparison and expandable scoring text');
  await writeFile(resolve(out, 'checks.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(report);
} finally { await browser.close(); }
