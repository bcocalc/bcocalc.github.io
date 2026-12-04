import {restoreSmartStop,smartStopPaths} from './smart-stop-scope.mjs';
// Reverse only the exact rename release before checking the older pinned sources.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./mobile-nav-pop-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
export const mobileNavPopPaths=[...Object.keys(plan.files),...smartStopPaths,'tests/mobile-nav-pop-scope.mjs','tests/mobile-nav-pop-scope.json'];
export function restoreMobileNavPop(path,source){
  source=restoreSmartStop(path,source);
  const file=plan.files[path];if(!file)return source;
  assert.equal(hash(source),file.afterSha256,'Exact mobile nav and POP candidate: '+path);
  if(file.added)return source;
  for(const hunk of [...file.hunks].reverse()){
    assert.equal(source.slice(hunk.offset,hunk.offset+hunk.after.length),hunk.after,'Exact mobile nav and POP span: '+path);
    source=source.slice(0,hunk.offset)+hunk.before+source.slice(hunk.offset+hunk.after.length);
  }
  assert.equal(hash(source),file.beforeSha256,'Nav and POP inverse preserves prior live source: '+path);
  return source;
}
for(const path of Object.keys(plan.files)){
  restoreMobileNavPop(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n'));
}
console.log('PASS exact mobile nav and POP scope; prior source guards remain active');
