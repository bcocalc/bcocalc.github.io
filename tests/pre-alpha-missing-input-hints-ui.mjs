// Missing-input hints: synthetic jobs only, served by the isolated localhost fixture (tests/sync-preview.mjs).
// Production requests are blocked and any non-GET /v1 request fails the test. No real jobs or Firebase are touched.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {BUILD} from '../pre-alpha/model.mjs';
const require=createRequire(import.meta.url);
let pw;try{pw=require('playwright');}catch{pw=require(join(dirname(dirname(process.execPath)),'node_modules/playwright'));}
const engine=process.env.TAPCALC_BROWSER||'chromium';

const base={bcoPipeMaterial:'CarbonSteel'};
const job=(id,label,operationType,state)=>({id,record:{jobBundle:{sharedState:{jobDescription:'Synthetic '+label},selectedOperationId:id+'-op',operations:[{id:id+'-op',label,operationType,state:{...base,...state}}]}}});
const history=[
  job('hot-blank','Blank Hot Tap','Hot Tap',{}),
  job('hot-no-cutter-id','Hot Tap without cutter ID','Hot Tap',{preAlphaPipeOD:'12.75',bcoPipeID:'12',bcoCutterOD:'11'}),
  job('hot-invalid-md','Hot Tap with invalid MD','Hot Tap',{md:'abc',ptc:'1',start:'2',preAlphaPipeOD:'12.75',bcoPipeID:'12',bcoCutterOD:'11',bcoCutterID:'9'}),
  job('hot-complete','Complete Hot Tap','Hot Tap',{md:'10',ptc:'1',start:'2',preAlphaPipeOD:'12.75',bcoPipeID:'12',bcoCutterOD:'11',bcoCutterID:'9'}),
  job('hs-blank','Blank Hi-Stop','Hi-Stop',{}),
  job('hs-od-only','Hi-Stop with O.D. only','Hi-Stop',{preAlphaPipeOD:'6'}),
  job('hs-id-only','Hi-Stop with I.D. only','Hi-Stop',{bcoPipeID:'5'}),
  job('hs-bad-pipe','Hi-Stop with I.D. not below O.D.','Hi-Stop',{preAlphaPipeOD:'6',bcoPipeID:'6'}),
  job('hs-ok','Hi-Stop with valid pipe','Hi-Stop',{preAlphaPipeOD:'6.625',bcoPipeID:'6'}),
  job('line-blank','Blank Line Stop','Line Stop',{})
];
const stored=JSON.stringify(history);
const missingCutterId='Coupon free needs Cutter I.D. BCO uses Cutter O.D.; its result stays independent.';
const pointsToWarnings=/warnings below/;
// Each case: job, stage, exact hint sentences that must appear, and whether a visible warning must exist.
const cases=[
  {job:'hot-blank',stage:'pipe',hints:['Enter Actual pipe O.D., Pipe I.D., Cutter O.D.',missingCutterId]},
  {job:'hot-blank',stage:'tap',hints:['Enter Measured distance (MD), Pilot to cutter (PTC), Rod start.']},
  {job:'hot-no-cutter-id',stage:'pipe',hints:[missingCutterId],absent:[/^Enter /]},
  {job:'hot-invalid-md',stage:'tap',hints:['Review the Hot Tap input warnings below.'],warning:true},
  {job:'hot-complete',stage:'pipe',absent:[/^Enter /,/Coupon free needs/,pointsToWarnings]},
  {job:'hot-complete',stage:'tap',absent:[/^Enter /,pointsToWarnings]},
  {job:'hs-blank',stage:'pipe',hints:['Enter Actual pipe O.D., Pipe I.D.']},
  {job:'hs-od-only',stage:'pipe',hints:['Enter Pipe I.D.']},
  {job:'hs-id-only',stage:'pipe',hints:['Enter Actual pipe O.D.']},
  {job:'hs-bad-pipe',stage:'pipe',hints:['Review the Pipe & cutter input warnings below.'],warning:true},
  {job:'hs-ok',stage:'pipe',absent:[/^Enter /,pointsToWarnings]},
  {job:'hs-blank',stage:'hiStop',hints:[/^Enter Hi-Stop measured distance/]},
  {job:'line-blank',stage:'stop',hints:['Enter Measured distance (MD), Lost distance (LD).']}
];

const server=spawn(process.execPath,['tests/sync-preview.mjs'],{stdio:['ignore','pipe','inherit']});
let browser;
try{
  const url=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Preview timeout')),10000);server.stdout.on('data',data=>{const match=String(data).match(/http:\/\/127\.0\.0\.1:\d+/);if(match){clearTimeout(timer);resolve(match[0]);}});});
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.TAPCALC_CHROMIUM_PATH?{executablePath:process.env.TAPCALC_CHROMIUM_PATH}:engine==='chromium'&&!process.env.CI?{channel:'chrome'}:{})});
  for(const mobile of [true,false]){
    const device=mobile?'phone':'desktop';
    const context=await browser.newContext({...mobile?pw.devices['iPhone 13']:{viewport:{width:1280,height:900}},serviceWorkers:'block'});
    const page=await context.newPage();page.setDefaultTimeout(15000);
    const errors=[],writes=[],external=[],activate=locator=>mobile?locator.tap():locator.click();
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>{if(!request.url().startsWith(url)&&!request.url().startsWith('data:')&&!request.url().startsWith('blob:'))external.push(request.url());});
    await page.route('**/v1/**',async route=>{if(route.request().method()!=='GET')writes.push(route.request().method());await route.fulfill({json:{documents:[]}});});
    await page.addInitScript(old=>{if(!localStorage.getItem('measurementCardHistoryV1'))localStorage.setItem('measurementCardHistoryV1',old);},stored);
    await page.goto(url+'/pre-alpha/');
    await page.waitForFunction(()=>document.getElementById('connection').textContent.includes('Connected'));
    // The visible build label matches the synchronized release identity (e.g. pre-alpha29 -> BUILD 29).
    assert.equal((await page.locator('.edition').first().textContent()).trim(),'BUILD '+BUILD.replace(/^pre-alpha/,''),device+': visible build label');
    let opened='';
    for(const item of cases){
      const label=device+' '+item.job+' '+item.stage;
      if(opened!==item.job){
        await activate(page.locator('.main-nav [data-page="library"]'));
        await activate(page.locator('[data-source="device"]'));
        await activate(page.locator('.job-card[data-job="'+item.job+'"]'));
        opened=item.job;
      }
      await activate(page.locator('[data-step="'+item.stage+'"]').first());
      await page.locator('#results .result-panel').first().waitFor();
      const hints=(await page.locator('#results .result-hint:not(.fraction-note)').allTextContents()).map(text=>text.trim());
      const warnings=await page.locator('#results p.warning').count();
      for(const expected of item.hints||[]){
        assert.ok(hints.some(text=>expected instanceof RegExp?expected.test(text):text===expected),label+': expected hint '+expected+' in '+JSON.stringify(hints));
      }
      for(const forbidden of item.absent||[])assert.ok(!hints.some(text=>forbidden.test(text)),label+': unexpected hint '+forbidden+' in '+JSON.stringify(hints));
      // Invariants for every case.
      assert.ok(!hints.some(text=>/\.\.$/.test(text)),label+': doubled punctuation in '+JSON.stringify(hints));
      assert.ok(!hints.some(text=>/Hot tap/.test(text)),label+': lower-case Hot tap in '+JSON.stringify(hints));
      if(hints.some(text=>pointsToWarnings.test(text)))assert.ok(warnings>0,label+': hint points to warnings but none are visible');
      if(item.warning)assert.ok(warnings>0,label+': expected a visible warning');
    }
    // Go through the actual workspace, including touch, and verify focus and the next field.
    const shortcut=page.locator('#next-check');
    const focused=()=>page.evaluate(()=>document.activeElement.dataset.field);
    const openFixture=async id=>{
      await activate(page.locator('.main-nav [data-page="library"]'));
      await activate(page.locator('[data-source="device"]'));
      await activate(page.locator('.job-card[data-job="'+id+'"]'));
      await page.locator('#measurement-workspace').waitFor();
    };
    await activate(page.locator('[data-step="review"]'));
    assert.match(await shortcut.innerText(),/Next to check\s+Enter Actual pipe O.D./);
    await activate(shortcut);
    assert.equal(await focused(),'preAlphaPipeOD',device+': Review shortcut focuses exact field');
    assert.equal(await page.locator('[data-step="pipe"]').getAttribute('aria-current'),'step');
    await page.locator('[data-field="preAlphaPipeOD"]').fill('12.75');
    assert.match(await shortcut.innerText(),/Next to check\s+Enter Pipe I.D./);
    await activate(shortcut);
    assert.equal(await focused(),'bcoPipeID',device+': same-step shortcut focuses next field');
    await page.locator('[data-field="bcoPipeID"]').fill('12');
    await page.locator('[data-field="bcoCutterOD"]').fill('11');
    assert.match(await shortcut.innerText(),/Next to check\s+Enter Measured distance/);
    await openFixture('hot-no-cutter-id');
    assert.match(await shortcut.innerText(),/Next to check\s+Enter Measured distance/,device+': required takes priority over coupon free');
    await activate(shortcut);
    assert.equal(await focused(),'md',device+': shortcut changes step and focuses MD');
    await page.locator('[data-field="md"]').fill('10');
    await page.locator('[data-field="ptc"]').fill('1');
    await page.locator('[data-field="start"]').fill('2');
    assert.match(await shortcut.innerText(),/Optional\s+Coupon free needs Cutter I.D./);
    await activate(shortcut);
    assert.equal(await focused(),'bcoCutterID');
    await page.locator('[data-field="bcoCutterID"]').fill('9');
    await shortcut.waitFor({state:'hidden'});
    await openFixture('hot-complete');
    await shortcut.waitFor({state:'hidden'});
    await openFixture('hs-blank');
    await activate(shortcut);
    assert.equal(await focused(),'preAlphaPipeOD');
    assert.deepEqual(errors,[],device+': page errors');
    assert.deepEqual(writes,[],device+': non-GET /v1 requests');
    assert.deepEqual(external,[],device+': requests left the isolated fixture');
    assert.equal(await page.evaluate(()=>localStorage.getItem('measurementCardHistoryV1')),stored,device+': viewing hints must not rewrite synthetic saved jobs');
    await context.close();
  }
  console.log('PASS missing-input hints: '+cases.length+' cases on phone and desktop with synthetic jobs; label BUILD '+BUILD.replace(/^pre-alpha/,''));
}finally{
  await browser?.close();server.kill();
}
