import assert from 'node:assert/strict';
import test from 'node:test';
import {phases,validateSavedJobRollback as verify} from './offline-saved-job-evidence.mjs';
const origin='http://127.0.0.1:18234',testId='tapcalc-synthetic-cold-001';
const expected={baseline:{workspace:'a'.repeat(64),worker:'b'.repeat(64)},candidate:{workspace:'c'.repeat(64),worker:'d'.repeat(64)}};
function fixture(){
  return {testId,origin,testProject:'demo-tapcalc-offline',expected,requests:phases.map(phase=>({phase,url:origin+'/pre-alpha/',method:'GET'})),
    checkpoints:phases.map((phase,i)=>{
      const offline=phase.endsWith('-offline'),v=phase.startsWith('candidate')?'candidate':'baseline';
      return {phase,origin,profileId:'fixture-profile',browserInstanceId:'browser-'+i,navigatorOnline:!offline,workerControlled:true,
        workspaceHash:expected[v].workspace,workerHash:expected[v].worker,jobId:'job-1',operationId:'op-2',operationCount:2,
        rawJob:JSON.stringify({testId,operationIds:['op-1','op-2'],state:{notes:'synthetic',blank:'',nullValue:null,zero:0}}),legacyRaw:null,
        serverRequestsBefore:i,serverRequestsAfter:i,workspaceFromServiceWorker:offline,uncachedProbe:offline?{failed:true,url:origin+'/__tapcalc_offline_probe__/offline-'+i}:null};
    })};
}
test('valid evidence shape passes (synthetic verifier control only)',()=>{const r=verify(fixture());assert.equal(r.verified,true);assert.equal(r.phases,5);assert.equal(r.jobHash.length,64);});
for(const [name,change,reason] of [
  ['skipped a phase',x=>x.checkpoints.splice(2,1),/phase/],
  ['opens real site',x=>x.origin='https://example.com',/loopback/],
  ['wrong Firebase',x=>x.testProject='real-project',/regular expression/],
  ['swapped profile',x=>x.checkpoints[2].profileId='other',/profile changed/],
  ['did not restart',x=>x.checkpoints[2].browserInstanceId=x.checkpoints[1].browserInstanceId,/cold-start/],
  ['actually online',x=>x.checkpoints[2].navigatorOnline=true,/network state/],
  ['uncontrolled page',x=>x.checkpoints[4].workerControlled=false,/service worker/],
  ['wrong active worker',x=>x.checkpoints[2].workerHash=expected.baseline.worker,/active worker bytes/],
  ['stale workspace after update',x=>x.checkpoints[1].workspaceHash=expected.baseline.workspace,/workspace bytes/],
  ['wrong rollback asset',x=>x.checkpoints[4].workspaceHash=expected.candidate.workspace,/workspace bytes/],
  ['wrong job',x=>x.checkpoints[2].jobId='job-2',/different job/],
  ['wrong selected operation',x=>x.checkpoints[4].operationId='op-1',/selected operation/],
  ['same values in different byte order',x=>x.checkpoints[2].rawJob=' '+x.checkpoints[2].rawJob,/job bytes/],
  ['legacy key overwritten',x=>x.checkpoints[4].legacyRaw='{}',/Legacy storage/],
  ['offline positive from network',x=>x.checkpoints[2].workspaceFromServiceWorker=false,/did not come/],
  ['offline navigation contacted the loopback server',x=>x.checkpoints[2].serverRequestsAfter++,/reached the server/],
  ['missing request log for a phase',x=>x.requests.splice(2,1),/Missing browser request/],
  ['no negative network control',x=>x.checkpoints[2].uncachedProbe.failed=false,/uncached/],
  ['reused cached network probe',x=>x.checkpoints[4].uncachedProbe.url=x.checkpoints[2].uncachedProbe.url,/Reuse of/],
  ['Firebase network attempt',x=>x.requests.push({phase:'candidate-online',url:'https://example.com/jobs',method:'GET'}),/External network/],
  ['local backend write',x=>x.requests.push({phase:'baseline-online',url:origin+'/jobs',method:'POST'}),/writes are forbidden/],
]) test(name,()=>{const x=fixture();change(x);assert.throws(()=>verify(x),reason);});
