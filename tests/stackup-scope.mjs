// Reverse only reviewed Build 29 edits before applying all earlier release guards.
// Offsets are line indices in the candidate after reversing the version tokens.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {restoreBeforeNextCheck,nextCheckPaths} from './next-check-scope.mjs';
import {restoreBuild30Identity, build30IdentityPaths} from './build30-identity.mjs';
const plan=JSON.parse(readFileSync(new URL('./stackup-scope.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
export const stackupPaths=['tests/stackup-scope.mjs','tests/stackup-scope.json',...Object.keys(plan),...nextCheckPaths,...build30IdentityPaths];
export function restoreBuild28(path,source){
  source=restoreBeforeNextCheck(path,restoreBuild30Identity(path,source));
  if(!Object.hasOwn(plan,path))return source;
  const entry=plan[path];
  assert.equal(hash(source),entry.candidate,'Exact Build 29 candidate: '+path);
  if(entry.added)return source;
  for(const prefix of ['pre-alpha','BUILD ','build '])source=source.replaceAll(prefix+29,prefix+28);
  const lines=source.split('\n');
  for(const [index,count,original] of [...entry.edits].reverse())lines.splice(index,count,...original);
  const previous=lines.join('\n');
  assert.equal(hash(previous),entry.baseline,'Exact Build 28 restoration: '+path);
  return previous;
}
for(const path of Object.keys(plan)){
  restoreBuild28(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n'));
}
