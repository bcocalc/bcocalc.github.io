// Reverse only the reviewed Next to check candidate before applying Build 29's
// existing scope guards. Both candidate bytes and the restored baseline are pinned.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {restoreBuild30Identity} from './build30-identity.mjs';
const entries=JSON.parse(readFileSync(new URL('./next-check-scope.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
export const nextCheckPaths=['tests/next-check-scope.mjs','tests/next-check-scope.json',...Object.keys(entries)];
export function restoreBeforeNextCheck(path,source){
  if(!Object.hasOwn(entries,path))return source;
  const entry=entries[path];
  assert.equal(hash(source),entry.candidate,'Exact Next to check candidate: '+path);
  const lines=source.split('\n');
  for(const [offset,count,prior] of [...entry.edits].reverse())lines.splice(offset,count,...prior);
  const restored=lines.join('\n');
  assert.equal(hash(restored),entry.baseline,'Exact Build 29 reconstruction: '+path);
  return restored;
}
for(const path of Object.keys(entries)){
  restoreBeforeNextCheck(path,restoreBuild30Identity(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n')));
}
