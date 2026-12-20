// Run from the repo root with Playwright and Chromium.
const engine = process.env.TAPCALC_BROWSER || 'chromium';
const browserType = require('playwright')[engine];
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  const browser = await browserType.launch({executablePath: engine === 'chromium' ? process.env.CHROMIUM_PATH : undefined});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const file = decodeURIComponent(new URL(route.request().url()).pathname.slice(1));
      if (file === 'test') return route.fulfill({contentType:'text/html', body:
        '<meta name="viewport" content="width=device-width"><main></main><script type="module">import {createReferences} from "./pre-alpha/references.mjs";createReferences(document.querySelector("main"))</script>'});
      return /^(pre-alpha\/)?(vendor\/)?[\w.-]+\.m?js$|^reference\/stackups\/Hot Tap Stackups\.pdf$|^stackup-viewer\.css$|^measurement-card\.html$/.test(file) && fs.existsSync(file)
        ? route.fulfill({path:file}) : route.abort();
    });
    await page.goto('http://localhost/test');
    await page.selectOption('#reference-category','stackups');
    await page.fill('#reference-query','2"');
    const labels = await page.locator('.stackup-card summary:first-child').allTextContents();
    assert(labels.length && labels.every(label => !label.startsWith('12"')));
    await page.fill('#reference-query','1-36');
    const trigger = page.locator('[data-stackup-open$="page=288"]');
    await trigger.locator('xpath=ancestor::details[1]/summary').tap();
    const dialog = page.locator('dialog[data-stackup-reader]');
    const close = dialog.getByText('× Close');
    async function check(button) {
      const url = page.url();
      await button.tap();
      await close.tap();
      await dialog.waitFor({state:'detached'});
      await button.tap();
      await dialog.locator('[aria-label="PDF page 288 of 288"]').waitFor();
      assert.equal(await dialog.evaluate(el => getComputedStyle(el).display), 'flex');
      assert(await dialog.getByLabel('Next page').isDisabled());
      await dialog.getByLabel('Previous page').tap();
      await dialog.locator('[aria-label="PDF page 287 of 288"]').waitFor();
      await dialog.getByLabel('Zoom in').tap();
      await dialog.locator('canvas').waitFor();
      await dialog.locator('section').evaluate(el => el.scrollTo(300,500));
      assert((await close.boundingBox()).y < 100);
      await close.tap();
      await dialog.waitFor({state:'detached'});
      assert.equal(page.url(),url);
    }
    await check(trigger);
    assert.equal(await page.inputValue('#reference-query'),'1-36');
    console.log('Pre-alpha passed');
    await page.goto('http://localhost/measurement-card.html?legacy=1');
    await page.evaluate(() => {
      document.body.dataset.activeScreen = 'ref';
      const search = document.getElementById('machineReferenceSearchInput');
      search.value = '1-36';
      search.dispatchEvent(new Event('input',{bubbles:true}));
      const select = document.getElementById('machineReferenceSelect');
      select.value = 'hot-tap-stackups-pdf-288';
      select.dispatchEvent(new Event('change',{bubbles:true}));
      document.body.prepend(document.getElementById('machineReferenceVisualOpen'));
    });
    await check(page.locator('#machineReferenceVisualOpen'));
    assert.equal(await page.inputValue('#machineReferenceSearchInput'),'1-36');
    assert.deepEqual(errors, []);
    console.log('Legacy passed');
  } finally { await browser.close(); }
})();
