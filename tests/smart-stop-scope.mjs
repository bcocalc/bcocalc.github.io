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
import {restoreBuild28,stackupPaths} from './stackup-scope.mjs';
export const smartStopPaths=[...stackupPaths,...Object.keys(plan.files),'tests/smart-stop-scope.mjs','tests/smart-stop-scope.json','tests/pre-alpha-missing-input-hints-ui.mjs','tests/pre-alpha-new-job-workflow-ui.mjs'];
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
// Exact New Job workflow change (choose the operation first, Resume Draft, Save to Shared Jobs label)
// and the matching test updates, restored to the Build 27 bytes before every earlier guard runs.
const newJobWorkflow={
  "pre-alpha/index.html": {
    "beforeSha256": "82e1ebccd8be18aa705eef8308a5f468d5dac4751c7391f69ddb2ff8355b972d",
    "afterSha256": "edcdda5418e46cfad12ab3987ab5e8f8240a7225070e9f245ef2b2a55fa7c619",
    "hunks": [
      {
        "offset": 2436,
        "before": "        <div id=\"resume\" hidden><p class=\"eyebrow\">CURRENT JOB</p><h2 id=\"resume-title\"></h2><p id=\"resume-position\"></p><p class=\"resume-note\">Your working copy stays here when you leave the workspace.</p></div>\n        <div class=\"welcome-actions\"><button id=\"resume-job\" class=\"primary\" data-action=\"resume\" hidden>Resume current job <span aria-hidden=\"true\">&rarr;</span></button><button id=\"home-new-job\" class=\"primary\" data-action=\"new\">New job</button><button data-page=\"library\">Saved jobs</button><button data-page=\"references\">References</button></div>\n",
        "after": "        <div id=\"resume\" hidden><p class=\"eyebrow\">CURRENT JOB</p><h2 id=\"resume-title\"></h2><p id=\"resume-position\"></p><p class=\"resume-note\">Your draft stays on this device. Saving to Shared Jobs is a separate action in the workspace.</p></div>\n        <div class=\"welcome-actions\"><button id=\"resume-job\" class=\"primary\" data-action=\"resume\" hidden>Resume Draft <span aria-hidden=\"true\">&rarr;</span></button><button id=\"home-new-job\" class=\"primary\" data-action=\"new\">New job</button><button data-page=\"library\">Saved jobs</button><button data-page=\"references\">References</button></div>\n"
      },
      {
        "offset": 4274,
        "before": "          <p class=\"result-hint\">Edits save on this device. Save Job keeps a complete local snapshot, then adds a new shared save when connected. Existing shared jobs stay unchanged.</p>\n          <button id=\"modern-save\" type=\"button\" disabled>Save Job</button><p id=\"modern-status\" role=\"status\" aria-live=\"polite\"></p>\n",
        "after": "          <p class=\"result-hint\">Edits save on this device. Save to Shared Jobs keeps a complete local snapshot, then adds a new shared save when connected. Existing shared jobs stay unchanged.</p>\n          <button id=\"modern-save\" type=\"button\" disabled>Save to Shared Jobs</button><p id=\"modern-status\" role=\"status\" aria-live=\"polite\"></p>\n"
      },
      {
        "offset": 10398,
        "before": "",
        "after": "  <dialog id=\"new-job-dialog\" aria-labelledby=\"new-job-title\"><header class=\"dialog-heading\"><h2 id=\"new-job-title\">Choose an operation</h2><button type=\"button\" data-close=\"new-job-dialog\" aria-label=\"Cancel new job\">&times;</button></header><p>Pick what you’re doing first. You can name the job later.</p><div id=\"new-job-options\" class=\"add-options\"><button type=\"button\" data-new-job-type=\"Hot Tap\">1. Hot Tap <span>Hot tap only</span></button><button type=\"button\" data-new-job-type=\"Line Stop\">2. Line Stop <span>Hot tap, line stop, then completion plug</span></button><button type=\"button\" data-new-job-type=\"Tap &amp; Complete\">3. Tap &amp; Complete <span>Hot tap, then completion plug</span></button><button type=\"button\" data-new-job-type=\"HTP\">4. HTP <span>Exact HTP chart and TCO</span></button><button type=\"button\" data-new-job-type=\"Hi-Stop\">5. Hi-Stop <span>Distinct LI, TCO, PSD and Plug Set</span></button><button type=\"button\" data-new-job-type=\"Smart Stop\">6. Smart Stop <span>Record three head lost distances</span></button></div><div class=\"dialog-actions\"><button type=\"button\" data-close=\"new-job-dialog\">Cancel</button></div></dialog>\n"
      }
    ]
  },
  "pre-alpha/workspace.mjs": {
    "beforeSha256": "33c5e74afa56e184cc5268d1a2a2c1fae2ae5735ffeed2b818729932fcb29e27",
    "afterSha256": "6e7905f1af54e5904d49f8677bc4db3764ae485e4881d7f996fb8771c179dc11",
    "hunks": [
      {
        "offset": 39107,
        "before": "",
        "after": "function showNewJobPicker() {\n  // Choosing or cancelling here never changes the current draft; a new draft is created only by beginNewJob.\n  $('new-job-dialog').showModal();\n}\nfunction beginNewJob(type) {\n  if(!OPERATION_CHOICES.includes(type)||!$('new-job-dialog').open)return;\n  const job=newJob();\n  const first=job.operations[0];\n  chooseOperationType(job,first,type);\n  const entry=stepsFor(first).includes('pipe')?'pipe':(stepsFor(first)[1]||'setup');\n  rememberStage(first,entry);\n  $('new-job-dialog').close();\n  active=job;\n  stage=entry;\n  persist();\n  renderWorkspace();\n  page('workspace');\n}\n"
      },
      {
        "offset": 41271,
        "before": "  if(button.dataset.action==='new'){active=newJob();stage='setup';persist();renderWorkspace();page('workspace');editDetails();}\n",
        "after": "  if(button.dataset.newJobType!==undefined){beginNewJob(button.dataset.newJobType);return;}\n  if(button.dataset.action==='new'){showNewJobPicker();return;}\n"
      }
    ]
  },
  "tests/pre-alpha-home.mjs": {
    "beforeSha256": "0460a2eceb54cb199268f857b49a5ad588c332737260727aa91cc7cc6df38e6a",
    "afterSha256": "4b4d8fb6800b3f4b15765306d9df973b2710f45ec3563b01dfa63e2049fd89b7",
    "hunks": [
      {
        "offset": 9386,
        "before": "await test('explicit New job preserves the prior job and only then creates a new draft',async()=>{const h=await harness({jobs:[job]});h.click({action:'new'});assert.equal(h.page(),'workspace');assert.notEqual(h.active().id,job.id);assert.equal(h.node('details-dialog').open,true);await h.flush();const saved=h.saved();assert.equal(saved.jobs.length,2);assert.deepEqual(saved.jobs.find(x=>x.id===job.id),job);h.travel(-1);assert.equal(h.page(),'home');assert.equal(h.node('details-dialog').open,false);});\n",
        "after": "await test('explicit New job preserves the prior job and only then creates a new draft',async()=>{const h=await harness({jobs:[job]});h.click({action:'new'});assert.equal(h.page(),'home');assert.equal(h.node('new-job-dialog').open,true);assert.deepEqual(h.active(),job);assert.deepEqual(h.writes,[]);h.click({close:'new-job-dialog'});assert.equal(h.node('new-job-dialog').open,false);assert.equal(h.page(),'home');assert.deepEqual(h.active(),job);assert.deepEqual(h.writes,[]);h.click({newJobType:'Line Stop'});assert.deepEqual(h.active(),job,'a stale chooser click after cancel creates nothing');assert.deepEqual(h.writes,[]);h.click({action:'new'});h.click({newJobType:'Line Stop'});assert.equal(h.page(),'workspace');assert.notEqual(h.active().id,job.id);assert.equal(h.node('new-job-dialog').open,false);assert.notEqual(h.node('details-dialog').open,true);assert.equal(h.active().operations.length,1);assert.equal(h.active().operations[0].operationType,'Line Stop');assert.equal(h.active().operations[0].workspaceStage,'pipe');await h.flush();const saved=h.saved();assert.equal(saved.jobs.length,2);assert.deepEqual(saved.jobs.find(x=>x.id===job.id),job);h.travel(-1);assert.equal(h.page(),'home');assert.ok(!h.node('details-dialog').open);assert.ok(!h.node('new-job-dialog').open);});\n"
      }
    ]
  },
  "tests/pre-alpha-home-ui.mjs": {
    "beforeSha256": "36b12dc45a081b8d07025cb66dd8d1864335647e693a0cbb16322440c10b74b6",
    "afterSha256": "682d36adfe1e52339e09772671f01b09cf7e1b9712dd58c5af888c56cf4dec5d",
    "hunks": [
      {
        "offset": 6595,
        "before": "      const beforeNew=await readWorkspaceSnapshot(page);await activate(page.locator('#home-new-job'));assert.ok(await page.locator('#details-dialog').isVisible());\n      await activate(page.locator('[data-close=\"details-dialog\"]'));const afterNew=await readWorkspaceSnapshot(page);\n",
        "after": "      const beforeNew=await readWorkspaceSnapshot(page);await activate(page.locator('#home-new-job'));assert.ok(await page.locator('#new-job-dialog').isVisible());\n      // Cancelling the operation chooser leaves the prior draft and storage untouched.\n      await activate(page.locator('#new-job-dialog .dialog-actions [data-close=\"new-job-dialog\"]'));assert.ok(!(await page.locator('#new-job-dialog').isVisible()));assert.ok(await page.locator('#home').isVisible());\n      assert.deepEqual(await readWorkspaceSnapshot(page),beforeNew);\n      await activate(page.locator('#home-new-job'));await activate(page.locator('[data-new-job-type=\"Hot Tap\"]'));assert.ok(await page.locator('#job-workspace').isVisible());assert.ok(!(await page.locator('#details-dialog').isVisible()));\n      const afterNew=await readWorkspaceSnapshot(page);\n"
      }
    ]
  },
  "tests/launch-branding-ui.mjs": {
    "beforeSha256": "890215b2b8f9ca18457598ca5eb163c12063cfee7c59f6ca69ee7183447b0e03",
    "afterSha256": "46617b0a1036f7c70c3519de187757c6f17fd7d377c351d3304117ceb8598a1e",
    "hunks": [
      {
        "offset": 1795,
        "before": "  await activate(page.locator('#home-new-job'));await page.locator('#details-dialog').waitFor({state:'visible'});await activate(page.locator('#details-dialog [data-close=\"details-dialog\"]'));await waitForWorkspaceSave(page);assert.equal(await page.locator('#job-origin').textContent(),'LOCAL WORKING COPY');\n",
        "after": "  await activate(page.locator('#home-new-job'));await page.locator('#new-job-dialog').waitFor({state:'visible'});await activate(page.locator('[data-new-job-type=\"Hot Tap\"]'));await waitForWorkspaceSave(page);assert.equal(await page.locator('#job-origin').textContent(),'LOCAL WORKING COPY');\n"
      }
    ]
  },
  "tests/pre-alpha-families-ui.mjs": {
    "beforeSha256": "5ec506a61df312548e423470308484343177d75578a5d462a2ca910ad6a6b26d",
    "afterSha256": "00600f04ef85211ea94a8cd3fad5ca87d3f2b6a7a6fe08596a672d6ec740b24d",
    "hunks": [
      {
        "offset": 4847,
        "before": "  await activate(page.locator('[data-action=\"new\"]').first());await page.locator('[data-detail=\"jobDescription\"]').fill('Fresh synthetic families');await activate(page.locator('#details-form [type=\"submit\"]'));\n  await page.locator('[data-field=\"operationType\"]').selectOption('HTP');await activate(page.locator('[data-step=\"htp\"]'));\n",
        "after": "  await activate(page.locator('[data-action=\"new\"]').first());await activate(page.locator('[data-new-job-type=\"Hot Tap\"]'));await activate(page.locator('[data-action=\"details\"]').first());await page.locator('[data-detail=\"jobDescription\"]').fill('Fresh synthetic families');await activate(page.locator('#details-form [type=\"submit\"]'));\n  await activate(page.locator('[data-step=\"setup\"]'));await page.locator('[data-field=\"operationType\"]').selectOption('HTP');await activate(page.locator('[data-step=\"htp\"]'));\n"
      }
    ]
  },
  "tests/pre-alpha-mco-ui.mjs": {
    "beforeSha256": "eafaaa21566044eb7772e58ca9014445d7a35e7f9aa7c9f38bbd877c9907e805",
    "afterSha256": "660fa9eae52acafd16c8a5e75d0062910eae80c396a7167c272717cc9e32b4d5",
    "hunks": [
      {
        "offset": 8384,
        "before": "",
        "after": "      await activate(page.locator('[data-new-job-type=\"Hot Tap\"]'));\n      await activate(page.locator('[data-action=\"details\"]').first());\n"
      }
    ]
  },
  "tests/release-check.mjs": {
    "beforeSha256": "25af25cfa8906b5f37692dfe4827140308084da62e34e131eb02df34056f17cb",
    "afterSha256": "39ad47aab407bf9a8c8df03ad728c4dc8fdb7a6e682b8f8857ffb6c64d387425",
    "hunks": [
      {
        "offset": 2985,
        "before": "",
        "after": "    checks.push(['pre-alpha-new-job-workflow-ui.mjs', { TAPCALC_BROWSER: browser }]);\n"
      }
    ]
  }
};
function restoreExactNewJobWorkflow(path,source){
  const file=newJobWorkflow[path];
  if(!file||hash(source)!==file.afterSha256)return source;
  for(const hunk of [...file.hunks].reverse()){
    assert.equal(source.slice(hunk.offset,hunk.offset+hunk.after.length),hunk.after,'Exact New Job workflow span: '+path);
    source=source.slice(0,hunk.offset)+hunk.before+source.slice(hunk.offset+hunk.after.length);
  }
  assert.equal(hash(source),file.beforeSha256,'New Job workflow inverse restores Build 27 source: '+path);
  return source;
}
// Exact Build 28 release identity: only the build number moved (27 -> 28). The Build 27 tree
// (main plus the reviewed New Job workflow) contains no Build 28 tokens, so this inverse is
// one-to-one; it runs first, then every earlier guard sees the reviewed Build 27 bytes.
const build28Identity=[['pre-alpha'+28,'pre-alpha'+27],['BUILD '+28,'BUILD '+27],['build '+28,'build '+27]];
const build28Tests={
  "tests/pre-alpha-pivot-setup.mjs": {
    "beforeSha256": "09d343ba58e301b4adc281da3ee436f209825f53743bae8709eb4754e677c628",
    "afterSha256": "87a6d653c9ed0da11b4430988d69bddc9bf12a05dff830d2ce94df3285111da6",
    "hunks": [
      {
        "offset": 8649,
        "before": "eq(createHash('sha256').update(readFileSync(new URL('../pre-alpha/reference-helpers.mjs',import.meta.url),'utf8').replaceAll('pre-alpha'+27,'pre-alpha'+26)).digest('hex'),'3bdcefe680b912b97f52d4e14090742048301aed634d1d33664fa42c4261fbe4');\n",
        "after": "eq(createHash('sha256').update(readFileSync(new URL('../pre-alpha/reference-helpers.mjs',import.meta.url),'utf8').replaceAll('pre-alpha'+28,'pre-alpha'+26)).digest('hex'),'3bdcefe680b912b97f52d4e14090742048301aed634d1d33664fa42c4261fbe4');\n"
      }
    ]
  }
};
function restoreExactBuild28(path,source){
  for(const [current,prior] of build28Identity)source=source.replaceAll(current,prior);
  const file=build28Tests[path];
  if(!file||hash(source)!==file.afterSha256)return source;
  for(const hunk of [...file.hunks].reverse()){
    assert.equal(source.slice(hunk.offset,hunk.offset+hunk.after.length),hunk.after,'Exact Build 28 test span: '+path);
    source=source.slice(0,hunk.offset)+hunk.before+source.slice(hunk.offset+hunk.after.length);
  }
  assert.equal(hash(source),file.beforeSha256,'Build 28 test inverse restores Build 27 source: '+path);
  return source;
}
export function restoreSmartStop(path,source){
  source=restoreBuild28(path,source);
  source=restoreExactBuild28(path,source);
  source=restoreExactNewJobWorkflow(path,source);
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
