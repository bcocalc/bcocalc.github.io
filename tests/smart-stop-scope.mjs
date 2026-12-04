// Verify this feature independently, then feed exact prior source to the existing release guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./smart-stop-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
export const smartStopPaths=[...Object.keys(plan.files),'tests/smart-stop-scope.mjs','tests/smart-stop-scope.json'];
export function restoreSmartStop(path,source){
  const file=plan.files[path];if(!file)return source;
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
