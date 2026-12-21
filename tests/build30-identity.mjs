// Pin the Build 30 identity-only diff without changing the prior content guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const plan=JSON.parse(readFileSync(new URL('./build30-identity.json',import.meta.url),'utf8'));
const hash=source=>createHash('sha256').update(source).digest('hex');
export const build30IdentityPaths=['tests/build30-identity.mjs','tests/build30-identity.json',...Object.keys(plan)];
export function restoreBuild30Identity(path,source){
  if(!Object.hasOwn(plan,path))return source;
  assert.equal(hash(source),plan[path].after,'Exact Build 30 identity: '+path);
  for(const prefix of ['pre-alpha','BUILD ','build '])source=source.replaceAll(prefix+30,prefix+29);
  if(path==='tests/pre-alpha-pivot-setup.mjs')source=source.replaceAll("'pre-alpha'+30","'pre-alpha'+29");
  assert.equal(hash(source),plan[path].before,'Build 30 changes only identity tokens: '+path);
  return source;
}
for(const path of Object.keys(plan)){
  restoreBuild30Identity(path,readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n'));
}
