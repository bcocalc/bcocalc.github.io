// Verify this feature independently, then feed exact prior source to the existing release guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./smart-stop-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
// Exact, independently reviewed pre-alpha V.3 presentation-only change.
// Before the existing Smart Stop assertion, restore only the known after-image.
const hintsWorkspace={
  "afterSha256": "6dbbf3d36906004ca5659650cb9b103b0a7907eef6b76cd5efd813ce13ed2120",
  "offset": 29960,
  "before": "    if(missing)$('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">'+(stage==='tap'?'Enter the required measurements for a result. Blank Hot Tap LD uses 0; other empty inputs are not assumed to be zero.':'Enter the measurements for a result. Empty fields are left blank rather than assumed to be zero.')+'</p>');\n",
  "after": "    if(missing){\n      const guidance=operationWarnings(op,active.sharedState.machineType).filter(w=>w.stage===stage&&w.kind==='missing').map(w=>w.message);\n      $('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">'+escape(guidance.join(' ')||'Review the '+stages[stage][0]+' input warnings below.')+'</p>');\n    }\n    if(stage==='pipe'&&results.some(([label,value])=>label==='Coupon free'&&!Number.isFinite(value))&&!String(op.state.bcoCutterID??'').trim())$('results').insertAdjacentHTML('beforeend','<p class=\"result-hint\">Coupon free needs Cutter I.D. BCO uses Cutter O.D.; its result stays independent.</p>');\n"
};
function restoreExactResultHints(path,source){
  if(path!=='pre-alpha/workspace.mjs'||hash(source)!==hintsWorkspace.afterSha256)return source;
  const {offset,before,after}=hintsWorkspace;
  assert.equal(source.slice(offset,offset+after.length),after,'Exact results guidance span: '+path);
  return source.slice(0,offset)+before+source.slice(offset+after.length);
}
export const smartStopPaths=[...Object.keys(plan.files),'tests/smart-stop-scope.mjs','tests/smart-stop-scope.json'];
export function restoreSmartStop(path,source){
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
