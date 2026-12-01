import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import {normalizeJob,STORAGE_KEY} from '../pre-alpha/model.mjs';
import {readWorkspaceSnapshot,waitForWorkspaceSave} from './pre-alpha-workspace-test-helpers.mjs';

const pw=createRequire(import.meta.url)('playwright');
const engine=process.env.TAPCALC_BROWSER||'chromium';
const server=spawn(process.execPath,['tests/sync-preview.mjs'],{stdio:['ignore','pipe','inherit']});
let browser;
try{
  const [output]=await once(server.stdout,'data');
  const base=String(output).match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  browser=await pw[engine].launch({headless:true});
  for(const width of [320,390,430,1280]){
    const phone=width<700,height=width===320?580:740;
    const page=await browser.newPage({...phone?pw.devices['iPhone 13']:{},viewport:{width,height},serviceWorkers:'block'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/*',route=>route.request().url().startsWith(base+'/')&&route.request().method()==='GET'?route.continue():route.abort());
    const state={md:'10',ld:'2',start:'5',ptc:'1',preAlphaPipeOD:'16',bcoPipeID:'15.5',bcoCutterOD:'8',mt:'52',htActualPop:'999',v3ActualPopInput:'99',v3ActualPop:{version:1,reading:'99'},future:{keep:true}};
    const fixture=normalizeJob({id:'isolated-test',source:'experimental',jobBundle:{selectedOperationId:'east',operations:[
      {id:'east',label:'East Side',operationType:'Line Stop',workspaceStage:'tap',state},
      {id:'west',label:'West Side',operationType:'Line Stop',workspaceStage:'tap',state:{...state,md:'11'}}
    ]}});
    await page.addInitScript(({job,key})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({build:'pre-alpha26',activeId:job.id,jobs:[job]}));},{job:fixture,key:STORAGE_KEY});
    await page.goto(base+'/pre-alpha/#workspace');
    const input=page.locator('[data-field="v3LineStopActualPopInput"]');
    const apply=page.getByRole('button',{name:'Apply actual POP',exact:true});
    const tap=locator=>phone?locator.tap():locator.click();
    const getJob=async()=>(await readWorkspaceSnapshot(page)).jobs.find(job=>job.id===fixture.id);
    const pop=()=>page.locator('.big-value').innerText();
    await input.waitFor();
    await waitForWorkspaceSave(page);
    const before=await getJob();
    assert.equal(await input.inputValue(),'');assert.ok(await apply.isDisabled());
    await input.fill('18 1/2');assert.match(await pop(),/^17\.0000/);
    await tap(apply);assert.match(await pop(),/^18\.5000/);
    await waitForWorkspaceSave(page);
    const after=await getJob();
    assert.deepEqual(before.original,after.original);assert.deepEqual(before.operations[1],after.operations[1]);
    assert.deepEqual(after.operations[0].state,{...before.operations[0].state,v3LineStopActualPopInput:'18 1/2',v3LineStopActualPop:{version:1,reading:'18 1/2'}});
    await page.reload();await input.waitFor();assert.match(await pop(),/^18\.5000/);
    await input.fill('bad');assert.ok(await apply.isDisabled());assert.match(await pop(),/^18\.5000/);
    await tap(page.getByRole('button',{name:'Use calculated POP',exact:true}));assert.match(await pop(),/^17\.0000/);
    await tap(page.locator('[data-step="stop"]'));assert.equal(await input.count(),0);
    if(phone){
      await tap(page.locator('[data-step="pipe"]'));
      const pane=page.locator('#page-scroll'),nav=page.getByRole('navigation',{name:'Main navigation'});
      const info=()=>page.evaluate(()=>({rect:document.querySelector('.main-nav').getBoundingClientRect().toJSON(),top:document.querySelector('#page-scroll').scrollTop,outer:scrollY,visible:visualViewport.height,fields:document.querySelector('#fields').getBoundingClientRect().top}));
      await pane.evaluate(el=>el.scrollTop=0);const a=await info();
      await pane.evaluate(el=>el.scrollTop=300);
      await page.waitForFunction(()=>document.querySelector('#page-scroll').scrollTop>100);
      const b=await info();
      assert.equal(a.rect.top,b.rect.top);assert.equal(b.outer,0);assert.ok(a.fields-b.fields>100);
      assert.ok(Math.abs(b.rect.bottom-b.visible)<2);
      await nav.getByRole('button',{name:'Saved jobs'}).tap();await page.locator('#library').waitFor();
      assert.equal((await info()).top,0);
      await nav.getByRole('button',{name:'Workspace'}).tap();assert.equal((await info()).top,b.top);
      await pane.evaluate(el=>el.scrollTop=el.scrollHeight);
      assert.ok(await page.locator('#job-workspace').evaluate(el=>el.getBoundingClientRect().bottom<document.querySelector('.main-nav').getBoundingClientRect().top));
      await nav.getByRole('button',{name:'Home'}).tap();await page.locator('#home').waitFor();
      await page.getByRole('button',{name:'Open menu'}).tap();
      await page.getByRole('navigation',{name:'Workspace menu'}).getByRole('button',{name:'References'}).tap();
      await page.locator('#references').waitFor();
      await page.setViewportSize({width,height:height-90});
      await page.waitForFunction(()=>Math.abs(document.querySelector('.main-nav').getBoundingClientRect().bottom-visualViewport.height)<2);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('PASS '+engine+' mobile navigation and Line Stop measured POP: three phone widths, desktop, pinned scroll, tabs and menu, explicit apply, reload, reset, and job preservation.');
}finally{await browser?.close();server.kill();}
