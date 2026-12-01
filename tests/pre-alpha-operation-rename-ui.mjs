import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import {normalizeJob, STORAGE_KEY, resultsFor} from '../pre-alpha/model.mjs';
import {readWorkspaceSnapshot,waitForWorkspaceSave} from './pre-alpha-workspace-test-helpers.mjs';
const pw=createRequire(import.meta.url)('playwright');
const engine=process.env.TAPCALC_BROWSER||'chromium';
const server=spawn(process.execPath,['tests/sync-preview.mjs'],{stdio:['ignore','pipe','inherit']});
let browser;
try{
  const [output]=await once(server.stdout,'data');
  const base=String(output).match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.TAPCALC_CHROMIUM_PATH?{executablePath:process.env.TAPCALC_CHROMIUM_PATH}:{})});
  for(const mobile of [true,false]){
    const context=await browser.newContext({...mobile?pw.devices['iPhone 13']:{viewport:{width:1280,height:800}},serviceWorkers:'block'});
    const page=await context.newPage(),external=[],errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{if(route.request().url().startsWith(base+'/'))return route.continue();external.push(route.request().url());return route.abort();});
    const job=normalizeJob({id:'isolated-rename',source:'experimental',jobBundle:{selectedOperationId:'east',operations:[
      {id:'east',label:'Line Stop 1',operationType:'Line Stop',state:{bcoPipeMaterial:'CarbonSteel',bcoPipeOD:'24.0',md:'11'},workspaceStage:'pipe'},
      {id:'west',label:'Line Stop 2',operationType:'Line Stop',state:{bcoPipeMaterial:'CarbonSteel',bcoPipeOD:'24.0',md:'22'},workspaceStage:'pipe'}
    ]}});
    await page.addInitScript(({job,key})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({build:'pre-alpha26',activeId:job.id,jobs:[job]}));},{job,key:STORAGE_KEY});
    await page.goto(base+'/pre-alpha/#workspace');
    const rename=page.getByRole('button',{name:'Rename',exact:true});
    await rename.waitFor();
    await waitForWorkspaceSave(page);
    const snap=async()=>(await readWorkspaceSnapshot(page)).jobs.find(item=>item.id===job.id);
    const before=await snap();
    const input=page.getByRole('textbox',{name:'Operation name'});
    const action=locator=>mobile?locator.tap():locator.click();
    const save=page.getByRole('button',{name:'Save name'});
    await action(rename);assert.equal(await input.inputValue(),'Line Stop 1');
    await input.fill('   ');await action(save);assert.ok(await input.isVisible());
    await input.fill('Discarded');await action(page.getByRole('button',{name:'Cancel',exact:true}));
    assert.equal(await page.locator('#operations [aria-current] strong').textContent(),'Line Stop 1');
    await action(rename);await input.fill('  East Side  ');await action(save);await waitForWorkspaceSave(page);
    assert.equal(await page.locator('#operations [aria-current] strong').textContent(),'East Side');
    assert.match(await page.locator('#step-count').textContent(),/East Side$/);
    const middle=await snap();
    assert.deepEqual(middle.operations[1],before.operations[1]);
    assert.deepEqual(middle.operations[0].state,before.operations[0].state);
    assert.deepEqual(resultsFor(middle.operations[0],'tap'),resultsFor(before.operations[0],'tap'));
    await action(page.locator('[data-operation="west"]'));await action(rename);await input.fill('West Side');await action(save);
    await waitForWorkspaceSave(page);await page.reload();await rename.waitFor();
    assert.deepEqual(await page.locator('#operations strong').allTextContents(),['East Side','West Side']);
    assert.match(await page.locator('#step-count').textContent(),/West Side$/);
    const after=await snap();
    assert.deepEqual(after.operations.map(op=>op.state),before.operations.map(op=>op.state));
    assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
    console.log('PASS '+(mobile?'touch (iPhone-sized '+engine+')':'desktop')+': rename, blank rejection, cancel, operation isolation and reload without external requests');
    await context.close();
  }
}finally{
  await browser?.close();server.kill();
}
