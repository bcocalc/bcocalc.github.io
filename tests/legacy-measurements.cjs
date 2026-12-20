// Run from the repository root with Playwright installed and Chromium available.
// CHROMIUM_PATH=/usr/bin/chromium node tests/legacy-measurements.cjs
const engine = process.env.TAPCALC_BROWSER || 'chromium';
const browserType = require('playwright')[engine];
const assert = require('node:assert/strict');

(async () => {
  const browser = await browserType.launch({ executablePath: engine === 'chromium' ? process.env.CHROMIUM_PATH : undefined });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const file = new URL(route.request().url()).pathname.slice(1);
      return ['measurement-card.html', 'measurement.js', 'stackup-data.js'].includes(file)
        ? route.fulfill({ path: file }) : route.abort();
    });
    await page.goto('http://localhost/measurement-card.html?legacy=1');
    await page.evaluate(() => {
      const get = id => document.getElementById(id);
      const check = (ok, label) => { if (!ok) throw new Error(label); };
      const set = (id, value, event = 'input') => {
        get(id).value = value;
        get(id).dispatchEvent(new Event(event, { bubbles: true }));
      };
      for (const value of ['1', '1/', '1/1', '1/16']) {
        set('md', value);
        check(get('md').value === value, 'Early conversion of ' + value);
      }
      get('md').dispatchEvent(new Event('blur'));
      check(get('md').value === '0.0625', 'Fraction on blur');
      set('decimalInput', '-1.25');
      check(get('decimalToFractionResult').textContent.startsWith('-1 1/4'), 'Signed fraction');
      set('bcoPipeOD', '4.0', 'change');
      set('bcoPipeID', '0.4');
      set('bcoCutterOD', '0.2');
      for (const [key, value] of Object.entries({md:10, ld:0, ptc:0.2, start:0, mt:20})) set(key, value);
      const warning = () => get('mtWarning').textContent;
      const travel = () => get('ttd').textContent;
      check(travel() === '12.2768' && warning().includes('PTC too long'), 'PTC equality');
      set('ptc', '0.1');
      check(!warning(), 'Valid input');
      set('mt', '1/0');
      check(travel() === '-' && warning().includes('cannot be verified'), 'Invalid travel');
      set('mt', '2');
      check(warning().includes('exceeds Machine Travel'), 'Travel exceeded');
      for (const id of ['4.5', '100', '0', '0.1']) {
        set('bcoPipeID', '0.4');
        check(travel() !== '-', 'Recover after invalid input');
        set('bcoPipeID', id);
        check(travel() === '-' && !localStorage.bcoData, 'Invalid geometry ' + id);
      }
      const rows = window.TAPCALC_STACKUP_REFERENCES;
      check(new Set(rows.map(r => r.id)).size === rows.length, 'Duplicate reference ID');
      check(new Set(rows.map(r => r.source + ':' + r.sourcePage)).size === rows.length, 'Duplicate page');
      for (const [source, count] of [['Hot Tap Stackups.pdf',288], ['HTP Stackups.pdf',6], ['Qualitech Stackup.pdf',10]]) {
        for (let page = 1; page <= count; page++) {
          check(rows.some(r => r.source === source && r.sourcePage === page), source + ' page ' + page);
        }
      }
      set('machineReferenceSearchInput', 'IP-914-108 specifications');
      check(get('machineReferenceSelect').value === 'hot-tap-stackups-pdf-209', 'Machine sheet search');
      const dimensions = rows.find(r => r.id === 'qualitech-stackup-pdf-5').dimensions;
      check(['10-3/4"', '19-1/2"'].every(d => dimensions.includes(d)), 'Mixed dimensions');
      check(rows.find(r => r.id === 'series-1-jackscrew-stack-ups-gate-valve-pdf-1')
        .range.includes('72" at 500 PSI'), 'Jackscrew limit');
      set('machineReferenceSearchInput', '2"');
      const options = [...get('machineReferenceSelect').options];
      check(options.length && !options.some(o => o.textContent.includes('12" 150# HOT TAP')), 'Size match');
      set('machineReferenceSearchInput', 'xyzznonexistent');
      check(get('machineReferenceDetailTitle').textContent === 'No matching stack-ups', 'Stale detail');
      set('machineReferenceSearchInput', 'Qualitech');
      check(get('machineReferenceSelect').options.length === 10, 'Search recovery');
    });
    assert.deepEqual(errors, []);
    console.log('Legacy calculator and stack-up checks passed.');
  } finally {
    await browser.close();
  }
})();
