// New Job workflow: New job -> choose the operation first -> Pipe & cutter -> Home -> Resume Draft.
// Synthetic drafts only, served by the isolated localhost fixture (tests/sync-preview.mjs).
// Production requests are blocked; any non-GET /v1 request fails the test, so nothing is shared
// unless "Save to Shared Jobs" is pressed explicitly (it never is here). No real jobs or Firebase.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {readWorkspaceSnapshot,waitForWorkspaceSave} from './pre-alpha-workspace-test-helpers.mjs';
const require=createRequire(import.meta.url);
let pw;try{pw=require('playwright');}catch{pw=require(join(dirname(dirname(process.execPath)),'node_modules/playwright'));}
const engine=process.env.TAPCALC_BROWSER||'chromium';

const server=spawn(process.execPath,['tests/sync-preview.mjs'],{stdio:['ignore','pipe','inherit']});
let browser;
try{
  const url=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Preview timeout')),10000);server.stdout.on('data',data=>{const match=String(data).match(/http:\/\/127\.0\.0\.1:\d+/);if(match){clearTimeout(timer);resolve(match[0]);}});});
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&!process.env.CI?{channel:'chrome'}:{})});
  for(const mobile of [true,false]){
    const device=mobile?'phone':'desktop';
    const context=await browser.newContext({...mobile?pw.devices['iPhone 13']:{viewport:{width:1280,height:900}}});
    const errors=[],writes=[],external=[];
    const activate=locator=>mobile?locator.tap():locator.click();
    await context.route('**/v1/**',async route=>{if(route.request().method()!=='GET')writes.push(route.request().method());await route.fulfill({json:{documents:[]}});});
    const open=async()=>{
      const page=await context.newPage();page.setDefaultTimeout(15000);
      page.on('pageerror',error=>errors.push(error.message));
      page.on('request',request=>{const target=request.url();if(!target.startsWith(url)&&!target.startsWith('data:')&&!target.startsWith('blob:'))external.push(target);});
      await page.goto(url+'/pre-alpha/');
      await page.waitForFunction(()=>document.getElementById('connection').textContent.includes('Connected'));
      return page;
    };
    const step=page=>page.locator('[data-step][aria-current="step"]').first().getAttribute('data-step');
    const draft=async page=>{const view=await readWorkspaceSnapshot(page);return {view,job:view.jobs.find(job=>job.id===view.activeId)};};
    const home=async page=>{await activate(page.locator('.main-nav [data-page="home"]'));await page.locator('#home').waitFor({state:'visible'});};

    const page=await open();
    // A prior synthetic draft made through the same chooser (Hot Tap), with one measured value.
    await activate(page.locator('#home-new-job'));
    await page.locator('#new-job-dialog').waitFor({state:'visible'});
    assert.equal(await page.locator('#details-dialog').isVisible(),false,device+': New job no longer opens Job details first');
    await activate(page.locator('[data-new-job-type="Hot Tap"]'));
    assert.equal(await step(page),'pipe',device+': Hot Tap starts at Pipe & cutter');
    await page.locator('[data-field="bcoPipeID"]').fill('12');await waitForWorkspaceSave(page);
    const prior=await draft(page);
    assert.equal(prior.job.operations[0].state.bcoPipeID,'12');

    // Cancelling the chooser (button, close icon and Escape) leaves the prior draft and storage exactly as they were.
    await home(page);
    for(const cancel of ['#new-job-dialog .dialog-actions [data-close="new-job-dialog"]','#new-job-dialog .dialog-heading [data-close="new-job-dialog"]','Escape']){
      await activate(page.locator('#home-new-job'));await page.locator('#new-job-dialog').waitFor({state:'visible'});
      if(cancel==='Escape')await page.keyboard.press('Escape');else await activate(page.locator(cancel));
      await page.locator('#new-job-dialog').waitFor({state:'hidden'});
      assert.ok(await page.locator('#home').isVisible(),device+': '+cancel+' stays on Home');
      assert.deepEqual(await readWorkspaceSnapshot(page),prior.view,device+': '+cancel+' must not touch the prior draft');
    }
    assert.equal((await page.locator('#resume-job').textContent()).trim().replace(/\s+→$/,''),'Resume Draft');

    // New job -> Line Stop first -> lands on Pipe & cutter.
    await activate(page.locator('#home-new-job'));await activate(page.locator('[data-new-job-type="Line Stop"]'));
    await page.locator('#job-workspace').waitFor({state:'visible'});
    assert.equal(await step(page),'pipe',device+': Line Stop starts at Pipe & cutter');
    assert.equal(await page.locator('[data-field="operationType"]').count(),0,device+': type picker is not shown on Pipe & cutter');
    await page.locator('[data-field="bcoPipeID"]').fill('6');await page.locator('[data-field="bcoCutterOD"]').fill('4');await waitForWorkspaceSave(page);
    const line=await draft(page);
    assert.notEqual(line.job.id,prior.job.id);
    assert.equal(line.job.operations.length,1);assert.equal(line.job.operations[0].operationType,'Line Stop');
    assert.equal(line.job.operations[0].workspaceStage,'pipe');
    assert.deepEqual(line.view.jobs.find(job=>job.id===prior.job.id),prior.job,device+': prior draft preserved byte-for-byte');

    // Home -> Resume Draft returns to the same job, operation, step and values.
    await home(page);
    assert.match(await page.locator('#resume-position').textContent(),/^Line Stop 1 \/ Pipe/);
    await activate(page.locator('#resume-job'));
    await page.locator('#job-workspace').waitFor({state:'visible'});
    assert.equal(await step(page),'pipe');
    assert.equal(await page.locator('[data-field="bcoPipeID"]').inputValue(),'6');
    assert.equal(await page.locator('[data-field="bcoCutterOD"]').inputValue(),'4');
    assert.deepEqual(await readWorkspaceSnapshot(page),line.view,device+': resuming writes nothing');

    // Save to Shared Jobs remains a separate, explicit action (never pressed here).
    assert.equal((await page.locator('#modern-save').textContent()).trim(),'Save to Shared Jobs');

    // Stale tab: a second tab creates a new draft; the first tab's later edit must not drop it.
    const other=await open();
    await activate(other.locator('#home-new-job'));await activate(other.locator('[data-new-job-type="HTP"]'));
    await other.locator('#job-workspace').waitFor({state:'visible'});await waitForWorkspaceSave(other);
    const fresh=await draft(other);
    await page.locator('[data-field="bcoCutterOD"]').fill('4.5');await page.waitForTimeout(500);
    const merged=await readWorkspaceSnapshot(other);
    for(const id of [prior.job.id,line.job.id,fresh.job.id])assert.ok(merged.jobs.some(job=>job.id===id),device+': stale-tab edit kept draft '+id);
    assert.deepEqual(merged.jobs.find(job=>job.id===prior.job.id),prior.job,device+': stale-tab edit left the prior draft untouched');
    await other.close();

    // Offline in an open tab (this fixture blocks service workers; installed-worker offline reloads are
    // covered by pre-alpha-worker-upgrade-ui): cancel, Resume Draft and New job all work without network.
    const beforeOffline=await readWorkspaceSnapshot(page);
    await context.setOffline(true);
    await home(page);
    await activate(page.locator('#home-new-job'));await page.locator('#new-job-dialog').waitFor({state:'visible'});
    await activate(page.locator('#new-job-dialog .dialog-actions [data-close="new-job-dialog"]'));await page.locator('#new-job-dialog').waitFor({state:'hidden'});
    assert.deepEqual(await readWorkspaceSnapshot(page),beforeOffline,device+': offline cancel changes nothing');
    await activate(page.locator('#resume-job'));await page.locator('#job-workspace').waitFor({state:'visible'});
    assert.equal(await step(page),'pipe',device+': offline resume returns to the same step');
    assert.equal(await page.locator('[data-field="bcoCutterOD"]').inputValue(),'4.5');
    await home(page);
    await activate(page.locator('#home-new-job'));await activate(page.locator('[data-new-job-type="Line Stop"]'));
    await page.locator('#job-workspace').waitFor({state:'visible'});assert.equal(await step(page),'pipe');
    const offlineNew=await readWorkspaceSnapshot(page);
    assert.equal(offlineNew.jobs.length,beforeOffline.jobs.length+1,device+': offline New job adds one local draft');
    for(const job of beforeOffline.jobs)assert.deepEqual(offlineNew.jobs.find(item=>item.id===job.id),job,device+': offline New job keeps existing draft '+job.id);
    await context.setOffline(false);

    assert.deepEqual(errors,[],device+': page errors');
    assert.deepEqual(writes,[],device+': nothing was sent to Shared Jobs without the explicit Save action');
    assert.deepEqual(external,[],device+': requests left the isolated fixture');
    await context.close();
  }
  console.log('PASS New Job workflow: chooser cancel (button, close, Escape) preserves the prior draft; Line Stop starts at Pipe & cutter; Home -> Resume Draft returns to the same job/step/values; stale tab keeps every draft; offline cancel/resume/new; no shared writes ('+engine+', phone and desktop)');
}finally{
  await browser?.close();server.kill();
}
