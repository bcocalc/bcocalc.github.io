// Local-only storage smoke test. From the repo root, with Playwright and Chromium installed:
//   node tests/offline-saved-job-storage-smoke.mjs
// Optional: TAPCALC_CHROMIUM points to a compatible installed Chrome/Chromium.
// Uses a fresh temporary profile, an allowlisted loopback server, and no production build or service.
// This proves the storage primitive can reopen a fake record, not the full app or a production upgrade.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import {mkdtemp,readFile,realpath,rm} from 'node:fs/promises';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {basename,dirname,join} from 'node:path';

const {chromium}=createRequire(import.meta.url)('playwright');
const profile=await mkdtemp(join(tmpdir(),'tapcalc-storage-smoke-'));
const moduleBytes=await readFile(new URL('../pre-alpha/workspace-database.mjs',import.meta.url));
const job=JSON.stringify({id:'synthetic-job-001',name:'Offline fake job',selected:'op-2',
  operations:[{id:'op-1',note:''},{id:'op-2',note:'offline demo',zero:0,empty:null}]});
const html=`<!doctype html><title>TapCalc storage smoke (synthetic)</title>
<button id="save" disabled>Save fake job</button><button id="reopen" disabled>Reopen fake job</button>
<output id="status">Loading</output><pre id="job"></pre><script type="module" src="/fixture.mjs"></script>`;
const fixture=`
import {createWorkspaceDatabase} from '/workspace-database.mjs';
const db=createWorkspaceDatabase();
const el=id=>document.getElementById(id);
function show(raw){el('job').textContent=raw ?? '';el('status').textContent=raw===null?'No fake job':'Reopened fake job';}
function fail(error){el('status').textContent='ERROR: '+error;}
el('save').onclick=async()=>{try {await db.update(()=>({raw:${JSON.stringify(job)}})); el('status').textContent='Saved fake job';}catch(e){fail(e);}};
el('reopen').onclick=async()=>{try{show(await db.read());}catch(e){fail(e);}};
try {
  await navigator.serviceWorker.register('/worker.js');
  await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller)
    await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
  for(const id of ['save','reopen']) el(id).disabled=false;
  el('status').textContent='Ready';
} catch (e) {fail(e);}
`;
const worker=`
const files=['/','/fixture.mjs','/workspace-database.mjs','/worker.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open('storage-test-v1').then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!files.includes(u.pathname)||u.search)return;
  e.respondWith(caches.open('storage-test-v1').then(c=>c.match(e.request)).then(r=>r||Response.error()));
});
`;
let hits=0;
const body=new Map([['/',['text/html',html]],['/fixture.mjs',['text/javascript',fixture]],
  ['/workspace-database.mjs',['text/javascript',moduleBytes]],['/worker.js',['text/javascript',worker]]]);
const server=createServer((req,res)=>{
  hits++;
  const file=req.method==='GET'&&body.get(req.url);
  if(!file){res.writeHead(404);res.end('not in fixture');return;}
  res.writeHead(200,{'Content-Type':file[0],
    'Content-Security-Policy':"default-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'",
    'Cache-Control':'no-store'});res.end(file[1]);
});
let context;
try{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const origin='http://127.0.0.1:'+server.address().port;
  const open=async()=>{
    context=await chromium.launchPersistentContext(profile,{
      headless:true,
      ...(process.env.TAPCALC_CHROMIUM?{executablePath:process.env.TAPCALC_CHROMIUM}:{}),
      args:['--disable-background-networking'],
    });
    context.setDefaultTimeout(12000);
    await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
    return context.pages()[0]??await context.newPage();
  };
  let page=await open();
  await page.goto(origin);
  await page.getByText('Ready',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Reopen fake job'}).click();
  await page.getByText('No fake job',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Save fake job'}).click();
  await page.getByText('Saved fake job',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Reopen fake job'}).click();
  await page.getByText('Reopened fake job',{exact:true}).waitFor();
  const saved=await page.locator('#job').textContent();
  assert.equal(saved,job);
  await context.close();context=null;

  page=await open();
  await context.setOffline(true);
  const priorHits=hits;
  const response=await page.goto(origin);
  assert.ok(response?.fromServiceWorker(),'Fresh browser must load the test page through its worker');
  assert.equal(await page.evaluate(()=>navigator.onLine),false);
  await page.getByText('Ready',{exact:true}).waitFor();
  const probeFailed=await page.evaluate(async()=>{try{await fetch('/uncached-probe',{cache:'no-store'});return false;}catch{return true;}});
  assert.equal(probeFailed,true,'An uncached network request must fail offline');
  await page.getByRole('button',{name:'Reopen fake job'}).click();
  await page.getByText('Reopened fake job',{exact:true}).waitFor();
  assert.equal(await page.locator('#job').textContent(),saved,'Reopened job must match every saved byte');
  assert.equal(hits,priorHits,'No HTTP requests may reach the server during offline reopen');
  console.log('PASS: fake job preserved byte-for-byte across Chromium shutdown and offline restart.');
  console.log('Verified app storage primitive only; no calculator, Shared Jobs, release worker, or live data used.');
  console.log('Synthetic job SHA-256:',createHash('sha256').update(saved).digest('hex'));
}finally{
  await context?.close().catch(()=>{});
  server.closeAllConnections();
  if(server.listening)await new Promise(resolve=>server.close(resolve));
  const clean=await realpath(profile);
  assert.equal(dirname(clean),await realpath(tmpdir()));
  assert.match(basename(clean),/^tapcalc-storage-smoke-[a-zA-Z0-9]+$/);
  await rm(clean,{recursive:true,force:true});
}
