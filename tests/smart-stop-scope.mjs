// Verify this feature independently, then feed exact prior source to the existing release guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./smart-stop-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
// Exact, independently reviewed pre-alpha V.3 presentation-only change.
// Before the existing Smart Stop assertion, restore only the known after-image.
const hintsWorkspace={
  "afterSha256": "dbf7b4efc8e65423756f23fff619c4cf0be02e340e430cb93e0c18b624ea2a19",
  "offset": 29975,
  "before": "$('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">'+(stage==='tap'?'Enter the required measurements for a result. Blank Hot Tap LD uses 0; other empty inputs are not assumed to be zero.':'Enter the measurements for a result. Empty fields are left blank rather than assumed to be zero.')+'",
  "after": "{\n      const stageChecks=operationWarnings(op,active.sharedState.machineType).filter(w=>w.stage===stage);\n      const guidance=stageChecks.filter(w=>w.kind==='missing').map(w=>w.message.replace(/\\.\\.$/,'.'));\n      if(!guidance.length&&stage==='pipe'&&familyStage(op)==='hiStop'){\n        const needs=[];\n        if(!Number.isFinite(pipeOD(op.state)))needs.push('Actual pipe O.D.');\n        if(!String(op.state.bcoPipeID??'').trim())needs.push('Pipe I.D.');\n        if(needs.length)guidance.push(('Enter '+needs.join(', ')+'.').replace(/\\.\\.$/,'.'));\n      }\n      const warningsShown=stageChecks.some(w=>!['info','missing'].includes(w.kind));\n      $('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">'+escape(guidance.join(' ')||(warningsShown?'Review the '+(STAGE_TITLES[stage]||stages[stage][0])+' input warnings below.':'Enter the measurements for a result. Empty fields are left blank rather than assumed to be zero.'))+'</p>');\n    }\n    if(stage==='pipe'&&results.some(([label,value])=>label==='Coupon free'&&!Number.isFinite(value))&&!String(op.state.bcoCutterID??'').trim())$('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">Coupon free needs Cutter I.D. BCO uses Cutter O.D.; its result stays independent."
};
function restoreExactResultHints(path,source){
  if(path!=='pre-alpha/workspace.mjs'||hash(source)!==hintsWorkspace.afterSha256)return source;
  const {offset,before,after}=hintsWorkspace;
  assert.equal(source.slice(offset,offset+after.length),after,'Exact results guidance span: '+path);
  return source.slice(0,offset)+before+source.slice(offset+after.length);
}
export const smartStopPaths=[...Object.keys(plan.files),'tests/smart-stop-scope.mjs','tests/smart-stop-scope.json','tests/pre-alpha-missing-input-hints-ui.mjs'];
const exactWorkerReadiness={
  "path": "tests/pre-alpha-worker-upgrade-ui.mjs",
  "offset": 9011,
  "before": "await page.waitForFunction(async({build,generation,other})=>{\n          const registration=await navigator.serviceWorker.getRegistration('./');\n          const controller=navigator.serviceWorker.controller;\n          if(!controller?.scriptURL.endsWith('?v='+build)||controller.state!=='activated'||registration?.active?.state!=='activated'||registration.installing||registration.waiting)return false;\n          const keys=await caches.keys(),prefix='tapcalc-pre-alpha-'+build+'-';\n          // The old controller uses the same URL, so wait for both old\n          // caches to be retired before treating candidate activation as done.\n          return keys.includes(prefix+generation)&&!keys.includes(prefix+other)&&(generation!=='smart-stop1'||!keys.includes('tapcalc-pre-alpha-pre-alpha13'));\n        },{build,generation,other},{timeout:30000});\n        return;\n      }\n      await page.waitForFunction(build=>navigator.serviceWorker.controller?.scriptURL.endsWith('?v='+build),build,{timeout:30000});\n      await page.evaluate(async build=>{\n        const registration=await navigator.serviceWorker.getRegistration('./'),worker=registration.active;\n        if(!worker.scriptURL.endsWith('?v='+build))throw new Error('Wrong worker version');\n        if(worker.state==='activated')return;\n        await new Promise((resolve,reject)=>{\n          const timeout=setTimeout(()=>reject(new Error('Worker activation timeout')),30000);\n          worker.addEventListener('statechange',()=>{if(worker.state==='activated'){clearTimeout(timeout);resolve();}});\n        });\n      },build);\n    }\n    async function waitSaved(){await page.waitForFunction(()=>document.getElementById('save-state').textContent==='Saved on this device');}\n    async function value(){return page.locator('[data-field=\"cpLiManual\"]').inputValue();}\n    async function load(build){\n      const response=await page.goto(base+'/pre-alpha/#workspace');\n      if(!response)await page.reload();\n      await page.waitForSelector('[data-field=\"cpLiManual\"]');await controlled(build);\n      assert.equal(await page.locator('.edition').textContent(),(build===BUILD?'BUILD ':'PRE-ALPHA ')+build.replace('pre-alpha',''));",
  "after": "// Await asynchronous observations; a Promise is truthy even when it resolves false.\n        const ready=await page.evaluate(async function awaitExactWorkerGeneration({build,generation,other,timeoutMs,pollMs}){\n          let timedOut=false,timer;\n          const cleanupPrefix='tapcalc-pre-alpha-'+build+'-';\n          const deadline=new Promise((_,reject)=>{\n            timer=setTimeout(()=>{\n              timedOut=true;\n              reject(new Error('Exact worker/cache generation did not settle: '+generation));\n            },timeoutMs);\n          });\n          const observe=async()=>{\n            while(!timedOut){\n              const registration=await navigator.serviceWorker.getRegistration('./');\n              const controller=navigator.serviceWorker.controller;\n              if(controller?.scriptURL.endsWith('?v='+build)&&controller.state==='activated'&&registration?.active?.state==='activated'&&!registration.installing&&!registration.waiting){\n                const keys=await caches.keys();\n                if(keys.includes(cleanupPrefix+generation)&&!keys.includes(cleanupPrefix+other)&&(generation!=='smart-stop1'||!keys.includes('tapcalc-pre-alpha-pre-alpha13')))return true;\n              }\n              if(!timedOut)await new Promise(resolve=>setTimeout(resolve,pollMs));\n            }\n          };\n          try{return await Promise.race([observe(),deadline]);}finally{clearTimeout(timer);}\n        },\n        {build,generation,other,timeoutMs:30000,pollMs:50});\n        assert.equal(ready,true,'Candidate worker and exact cache retirement must be verified');\n        return;\n      }\n      await page.waitForFunction(build=>navigator.serviceWorker.controller?.scriptURL.endsWith('?v='+build),build,{timeout:30000});\n      await page.evaluate(async build=>{\n        const registration=await navigator.serviceWorker.getRegistration('./'),worker=registration.active;\n        if(!worker.scriptURL.endsWith('?v='+build))throw new Error('Wrong worker version');\n        if(worker.state==='activated')return;\n        await new Promise((resolve,reject)=>{\n          const timeout=setTimeout(()=>reject(new Error('Worker activation timeout')),30000);\n          worker.addEventListener('statechange',()=>{if(worker.state==='activated'){clearTimeout(timeout);resolve();}});\n        });\n      },build);\n    }\n    async function waitSaved(){await page.waitForFunction(()=>document.getElementById('save-state').textContent==='Saved on this device');}\n    async function value(){return page.locator('[data-field=\"cpLiManual\"]').inputValue();}\n    function startupResource(value){\n      try{\n        const u=new URL(value);\n        if(u.origin!==base)return null;\n        const path=u.pathname;\n        if(path==='/pre-alpha/'||path==='/pre-alpha/index.html')return 'entry';\n        if(path==='/pre-alpha/workspace.mjs')return 'workspace';\n        if(path==='/pre-alpha/workspace-store.mjs')return 'workspace-store';\n        if(path==='/pre-alpha/workspace-database.mjs')return 'workspace-database';\n        if(path==='/pre-alpha/service-worker.js')return 'worker';\n        if(path==='/pre-alpha/firebase-config.js')return 'firebase-config';\n        return null;\n      }catch{return null;}\n    }\n    async function load(build){\n      const events=[];\n      const note=entry=>{if(events.length<30)events.push(entry);};\n      const onResponse=response=>{\n        const resource=startupResource(response.url());\n        if(resource)note({resource,status:response.status(),fromWorker:response.fromServiceWorker()});\n      };\n      const onFailure=request=>{\n        const resource=startupResource(request.url());\n        if(resource)note({resource,networkFailure:true});\n      };\n      const onError=error=>{const names=['AbortError','Error','InvalidStateError','ReferenceError','SecurityError','SyntaxError','TypeError'];\n        note({pageError:names.includes(error.name)?error.name:'other'});};\n      page.on('response',onResponse);page.on('requestfailed',onFailure);page.on('pageerror',onError);\n      try{\n        const response=await page.goto(base+'/pre-alpha/#workspace');\n        if(!response)await page.reload();\n        await page.waitForSelector('[data-field=\"cpLiManual\"]');\n        await controlled(build);\n        assert.equal(await page.locator('.edition').textContent(),(build===BUILD?'BUILD ':'PRE-ALPHA ')+build.replace('pre-alpha',''));\n      }catch(error){\n        const snapshot=page.evaluate(function readStartupDocument(){\n          const node=document.querySelector('[data-field=\"cpLiManual\"]');\n          const edition=document.querySelector('.edition')?.textContent.trim();\n          const state=document.querySelector('#save-state')?.textContent.trim();\n          const knownStates=['Opening device storage...','Saved on this device','Saving on this device…'];\n          return {\n            ready:document.readyState,\n            route:['#workspace','#home','#library'].includes(location.hash)?location.hash:'other',\n            edition:/^(BUILD|PRE-ALPHA) [0-9]{1,3}$/.test(edition??'')?edition:null,\n            saveState:state?(knownStates.includes(state)?state:'other'):null,\n            operations:document.querySelectorAll('#operations [data-operation]').length,\n            fieldPresent:Boolean(node),fieldHasLayout:Boolean(node?.getClientRects().length),\n            controllerState:navigator.serviceWorker?.controller?.state??null,\n          };\n        }).catch(()=>null);\n        let timer;\n        const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve(null),700);});\n        try{\n          const document=await Promise.race([snapshot,timeout]);\n          console.error('TAPCALC_STARTUP_TRACE',JSON.stringify({engine,mobile,phase,build,baseline:baselineCase.cacheRevision??baselineCase.build,events,document}));\n        }finally{clearTimeout(timer);}\n        throw error;\n      }finally{\n        page.off('response',onResponse);page.off('requestfailed',onFailure);page.off('pageerror',onError);\n      }",
  "beforeSha256": "0b8b581b2ced5d42ddd3471b5a8d72637cee801dc323f5e72d50dfe0abcdcc20",
  "afterSha256": "d3391afd768cebeb6ac1350359e6ba591539f1cb6d7473398f74c3eb3c24fe4d"
};
function restoreExactWorkerReadiness(path,source){
  const change=exactWorkerReadiness;
  if(path!==change.path||hash(source)!==change.afterSha256)return source;
  const {offset,before,after}=change;
  assert.equal(source.slice(offset,offset+after.length),after,'Exact worker readiness change span: '+path);
  const restored=source.slice(0,offset)+before+source.slice(offset+after.length);
  assert.equal(hash(restored),change.beforeSha256,'Worker readiness inverse restores original test: '+path);
  return restored;
}
const exactBaselineWorkflow={
  "path": ".github/workflows/library-safeguard.yml",
  "offset": 7092,
  "before": "- name: Verify independent offline and persistent-cache controls\n        run: |\n          node tests/pre-alpha-offline-control.mjs\n          node tests/pre-alpha-cache-context-control.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Check Pre-Alpha installed-worker upgrade, offline and rollback\n        run: node tests/pre-alpha-worker-upgrade-ui.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Verify operation renaming on phone and desktop\n        run: node tests/pre-alpha-operation-rename-ui.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Diagnose minimal offline runner after a failure\n        if: failure()\n        run: node tests/pre-alpha-offline-control.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Retain synthetic browser screenshots after a failure\n        if: failure()\n        uses: actions/upload-artifact@v4\n        with:\n          name: pre-alpha-diagnostics-${{ matrix.browser }}\n          path: |\n            /tmp/pre-alpha-*.png\n            /tmp/tapcalc-pop-evidence/*\n            /tmp/tapcalc-fraction-evidence/*\n          if-no-files-found: ignore\n          retention-days: 7\n\n  full-release:\n    needs: mobile-library\n    runs-on: ubuntu-24.04\n    # Same pinned environment as the component checks; no slow apt mirror setup.\n    container:\n      image: mcr.microsoft.com/playwright:v1.64.0-noble@sha256:06a9939e57531807f8d5fd76ce44b53165ffb7d7501d87ab10e285c20b1e971f\n      options: --user 1001\n    timeout-minutes: 40\n    steps:\n      - uses: actions/checkout@v4\n      - name: Fetch immutable fraction display upgrade and scope baseline\n        run: git fetch --no-tags --depth=1 origin ffacd8f8cf48cfc9c442f5e652394af79f123809\n      - name: Fetch immutable actual POP upgrade and scope baseline\n        run: git fetch --no-tags --depth=1 origin 2972089ac1b17b90f2bc0dae9f069d0ca9746018\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '24'\n      - name: Install pinned test-only dependency\n        run: npm install --no-save --package-lock=false --ignore-scripts playwright@1.64.0\n      - name: Verify both pinned preinstalled browser engines\n        run: |\n          node - <<'NODE'\n          const assert = require('node:assert/strict');\n          const {accessSync} = require('node:fs');\n          const pw = require('playwright');\n          assert.equal(require('playwright/package.json').version, '1.64.0');\n          for (const browser of ['chromium', 'webkit']) {\n            const executable = pw[browser].executablePath();\n            accessSync(executable);\n            console.log('PREINSTALLED_BROWSER', JSON.stringify({browser, executable, node: process.version}));\n          }\n          NODE\n      - name: Fetch immutable published 10, 11, 12, 14 and 16 baselines for installed-worker tests\n        run: |\n          git fetch --no-tags --depth=1 origin 21bf9b289196c25912f38424573b295209e49e03\n          git fetch --no-tags --depth=1 origin 54aec7b984cec1c37ddeea4c5e17c46376473a24\n          git fetch --no-tags --depth=1 origin e4e6389988e3f3767108b5b12a900d33e727a5ad\n          git fetch --no-tags --depth=1 origin 4e247fbebe0bab8cf7185487aa90fd90b0f25741\n          git fetch --no-tags --depth=1 origin 514157d290faa81714d48892095ad4758b5716a3\n          git fetch --no-tags --depth=1 origin b1c87408a9d77e3937d7872555b22f0f89776e83",
  "after": "    git fetch --no-tags --depth=1 origin 9de16d5de0cf78092086ae668d425ab6d0589c24\n          # Check that both same-build baselines actually contain the browser entry.\n          for revision in b0fc8d2555a24d53fead7d9213adcd34f0f55675 9de16d5de0cf78092086ae668d425ab6d0589c24; do\n            if ! git ls-tree --name-only \"$revision\" -- pre-alpha/index.html | grep -Fxq pre-alpha/index.html; then\n              echo \"Missing pinned browser baseline entry: $revision\" >&2\n              exit 1\n            fi\n          done\n      - name: Verify independent offline and persistent-cache controls\n        run: |\n          node tests/pre-alpha-offline-control.mjs\n          node tests/pre-alpha-cache-context-control.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Check Pre-Alpha installed-worker upgrade, offline and rollback\n        run: node tests/pre-alpha-worker-upgrade-ui.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Verify operation renaming on phone and desktop\n        run: node tests/pre-alpha-operation-rename-ui.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Diagnose minimal offline runner after a failure\n        if: failure()\n        run: node tests/pre-alpha-offline-control.mjs\n        env:\n          TAPCALC_BROWSER: ${{ matrix.browser }}\n      - name: Retain synthetic browser screenshots after a failure\n        if: failure()\n        uses: actions/upload-artifact@v4\n        with:\n          name: pre-alpha-diagnostics-${{ matrix.browser }}\n          path: |\n            /tmp/pre-alpha-*.png\n            /tmp/tapcalc-pop-evidence/*\n            /tmp/tapcalc-fraction-evidence/*\n          if-no-files-found: ignore\n          retention-days: 7\n\n  full-release:\n    needs: mobile-library\n    runs-on: ubuntu-24.04\n    # Same pinned environment as the component checks; no slow apt mirror setup.\n    container:\n      image: mcr.microsoft.com/playwright:v1.64.0-noble@sha256:06a9939e57531807f8d5fd76ce44b53165ffb7d7501d87ab10e285c20b1e971f\n      options: --user 1001\n    timeout-minutes: 40\n    steps:\n      - uses: actions/checkout@v4\n      - name: Fetch immutable fraction display upgrade and scope baseline\n        run: git fetch --no-tags --depth=1 origin ffacd8f8cf48cfc9c442f5e652394af79f123809\n      - name: Fetch immutable actual POP upgrade and scope baseline\n        run: git fetch --no-tags --depth=1 origin 2972089ac1b17b90f2bc0dae9f069d0ca9746018\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '24'\n      - name: Install pinned test-only dependency\n        run: npm install --no-save --package-lock=false --ignore-scripts playwright@1.64.0\n      - name: Verify both pinned preinstalled browser engines\n        run: |\n          node - <<'NODE'\n          const assert = require('node:assert/strict');\n          const {accessSync} = require('node:fs');\n          const pw = require('playwright');\n          assert.equal(require('playwright/package.json').version, '1.64.0');\n          for (const browser of ['chromium', 'webkit']) {\n            const executable = pw[browser].executablePath();\n            accessSync(executable);\n            console.log('PREINSTALLED_BROWSER', JSON.stringify({browser, executable, node: process.version}));\n          }\n          NODE\n      - name: Fetch immutable published 10, 11, 12, 14 and 16 baselines for installed-worker tests\n        run: |\n          git fetch --no-tags --depth=1 origin 21bf9b289196c25912f38424573b295209e49e03\n          git fetch --no-tags --depth=1 origin 54aec7b984cec1c37ddeea4c5e17c46376473a24\n          git fetch --no-tags --depth=1 origin e4e6389988e3f3767108b5b12a900d33e727a5ad\n          git fetch --no-tags --depth=1 origin 4e247fbebe0bab8cf7185487aa90fd90b0f25741\n          git fetch --no-tags --depth=1 origin 514157d290faa81714d48892095ad4758b5716a3\n          git fetch --no-tags --depth=1 origin b1c87408a9d77e3937d7872555b22f0f89776e83\n          git fetch --no-tags --depth=1 origin b0fc8d2555a24d53fead7d9213adcd34f0f55675\n          git fetch --no-tags --depth=1 origin 9de16d5de0cf78092086ae668d425ab6d0589c24\n          # Check that both same-build baselines actually contain the browser entry.\n          for revision in b0fc8d2555a24d53fead7d9213adcd34f0f55675 9de16d5de0cf78092086ae668d425ab6d0589c24; do\n            if ! git ls-tree --name-only \"$revision\" -- pre-alpha/index.html | grep -Fxq pre-alpha/index.html; then\n              echo \"Missing pinned browser baseline entry: $revision\" >&2\n              exit 1\n            fi\n          done",
  "beforeSha256": "86543f27567a72f25ad6fd9153b7fdc38cdc849a3d8de488c928c1eec86d287b",
  "afterSha256": "184431e1b85178619be3a2bdea4ba27d62e71d694cee4d6103fc5de573e9a1f2"
};
function restoreExactBaselineWorkflow(path,source){
  const change=exactBaselineWorkflow;
  if(path!==change.path||hash(source)!==change.afterSha256)return source;
  const {offset,before,after}=change;
  assert.equal(source.slice(offset,offset+after.length),after,'Exact installed-worker baseline setup changes: '+path);
  const prior=source.slice(0,offset)+before+source.slice(offset+after.length);
  assert.equal(hash(prior),change.beforeSha256,'Baseline setup inverse restores original workflow: '+path);
  return prior;
}
// Exact registration of the missing-input hints UI test in the release check (one added line).
const exactHintsRegistration={
  "path": "tests/release-check.mjs",
  "offset": 2925,
  "before": "",
  "after": "issing-input-hints-ui.mjs', { TAPCALC_BROWSER: browser }]);\n    checks.push(['pre-alpha-m",
  "beforeSha256": "bc78e3735b6e3220c85156eed2bced7c9761465306a6927dafff9d319491d78f",
  "afterSha256": "25af25cfa8906b5f37692dfe4827140308084da62e34e131eb02df34056f17cb"
};
function restoreExactHintsRegistration(path,source){
  const change=exactHintsRegistration;
  if(path!==change.path||hash(source)!==change.afterSha256)return source;
  const {offset,before,after}=change;
  assert.equal(source.slice(offset,offset+after.length),after,'Exact hints test registration span: '+path);
  const prior=source.slice(0,offset)+before+source.slice(offset+after.length);
  assert.equal(hash(prior),change.beforeSha256,'Hints test registration inverse restores original release check: '+path);
  return prior;
}
// Exact Build 27 release identity: the only change is the build number (26 -> 27) in the
// synchronized identifiers. Main at the Build 26 release contains none of the Build 27 tokens,
// so this inverse is one-to-one; every prior pin below still compares against Build 26 source.
const releaseIdentity=[['pre-alpha'+27,'pre-alpha'+26],['BUILD '+27,'BUILD '+26],['build '+27,'build '+26]];
function restoreExactReleaseIdentity(source){
  for(const [current,prior] of releaseIdentity)source=source.replaceAll(current,prior);
  return source;
}
// Exact Build 27 test adjustments. Legacy-helper byte pin (compare against Build 26 bytes).
const exactPivotHelperPin={
  "path": "tests/pre-alpha-pivot-setup.mjs",
  "offset": 8551,
  "before": "eq(createHash('sha256').update(readFileSync(new URL('../pre-alpha/reference-helpers.mjs',import.meta.url)",
  "after": "// Build 27 changed only the synchronized module query token; compare against the Build 26 bytes.\neq(createHash('sha256').update(readFileSync(new URL('../pre-alpha/reference-helpers.mjs',import.meta.url),'utf8').replaceAll('pre-alpha'+27,'pre-alpha'+26",
  "beforeSha256": "d538542e1a7329c79ac2578d88e449386908d80c88620a214e007e6c2b353ec5",
  "afterSha256": "09d343ba58e301b4adc281da3ee436f209825f53743bae8709eb4754e677c628"
};
// Exact Build 27 adjustment: the Build 26 baselines already show the BUILD label (one added clause).
const exactBaselineLabel={
  "path": "tests/pre-alpha-worker-upgrade-ui.mjs",
  "offset": 13319,
  "before": "",
  "after": "||build==='pre-alpha26'",
  "beforeSha256": "d3391afd768cebeb6ac1350359e6ba591539f1cb6d7473398f74c3eb3c24fe4d",
  "afterSha256": "9b2e0b8198225c668833cd95b1816b96ed372cd5bda270a56055e43e42bd3209"
};
function restoreExactBuild27Tests(path,source){
  for(const change of [exactPivotHelperPin,exactBaselineLabel]){
    if(path!==change.path||hash(source)!==change.afterSha256)continue;
    const {offset,before,after}=change;
    assert.equal(source.slice(offset,offset+after.length),after,'Exact Build 27 test span: '+path);
    const prior=source.slice(0,offset)+before+source.slice(offset+after.length);
    assert.equal(hash(prior),change.beforeSha256,'Build 27 test inverse restores original: '+path);
    return prior;
  }
  return source;
}
export function restoreSmartStop(path,source){
  source=restoreExactReleaseIdentity(source);
  source=restoreExactBuild27Tests(path,source);
  source=restoreExactBaselineWorkflow(path,source);
  source=restoreExactWorkerReadiness(path,source);
  source=restoreExactHintsRegistration(path,source);
  const file=plan.files[path];if(!file)return source;
  source=restoreExactResultHints(path,source);
  assert.equal(hash(source),file.afterSha256,'Exact Smart Stop scope: '+path);
  if(file.added)return source;
  for(const hunk of [...file.hunks].reverse()){
    assert.equal(source.slice(hunk.offset,hunk.offset+hunk.after.length),hunk.after,'Exact Smart Stop change span: '+path);
    source=source.slice(0,hunk.offset)+hunk.before+source.slice(hunk.offset+hunk.after.length);
  }
  assert.equal(hash(source),file.beforeSha256,'Smart Stop inverse retains prior source: '+path);
  return source;
}
for(const path of Object.keys(plan.files))restoreSmartStop(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n'));
console.log('PASS exact Smart Stop scope; all prior source guards remain active');
