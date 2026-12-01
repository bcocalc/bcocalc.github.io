import {restoreMobileNavPop,mobileNavPopPaths} from './mobile-nav-pop-scope.mjs';
// Reverse only the exact rename release before checking the older pinned sources.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./operation-rename-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
export const operationRenamePaths=[...Object.keys(plan.files),...mobileNavPopPaths,'tests/operation-rename-scope.mjs','tests/operation-rename-scope.json'];
export function restoreOperationRename(path,source){
  source=restoreMobileNavPop(path,source);
  const file=plan.files[path];if(!file)return source;
  assert.equal(hash(source),file.afterSha256,'Exact operation rename candidate: '+path);
  if(file.added)return source;
  for(const hunk of [...file.hunks].reverse()){
    assert.equal(source.slice(hunk.offset,hunk.offset+hunk.after.length),hunk.after,'Exact operation rename span: '+path);
    source=source.slice(0,hunk.offset)+hunk.before+source.slice(hunk.offset+hunk.after.length);
  }
  assert.equal(hash(source),file.beforeSha256,'Rename inverse preserves prior live source: '+path);
  return source;
}
for(const path of Object.keys(plan.files)){
  restoreOperationRename(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n'));
}
console.log('PASS exact operation rename scope; prior source guards remain active');
