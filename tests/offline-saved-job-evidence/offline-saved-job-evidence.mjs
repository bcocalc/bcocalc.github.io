import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const HEX=/^[0-9a-f]{64}$/;
export const phases=Object.freeze(['baseline-online','candidate-online','candidate-offline','rollback-online','rollback-offline']);
const digest=s=>createHash('sha256').update(s).digest('hex');
const nonEmpty=(v,name)=>assert.ok(typeof v==='string'&&v.length>0,name);
export function validateSavedJobRollback({testId,origin,testProject,expected,checkpoints,requests}={}){
  assert.match(testId??'',/^tapcalc-synthetic-[a-z0-9-]{8,}$/);
  const target=new URL(origin);
  assert.equal(target.origin,origin,'Expected a bare origin');
  assert.equal(target.protocol,'http:','Fixture must be loopback HTTP');
  assert.ok(['127.0.0.1','[::1]','localhost'].includes(target.hostname),'Never run against a public site');
  assert.match(testProject??'',/^(?:demo-tapcalc-[a-z0-9-]+|tapcalc-pre-alpha-test)$/);
  for(const variant of ['baseline','candidate'])for(const part of ['workspace','worker'])assert.match(expected?.[variant]?.[part]??'',HEX);
  assert.notEqual(expected.candidate.workspace,expected.baseline.workspace,'Distinguish actual candidate bytes');
  assert.ok(Array.isArray(requests)&&requests.length>0,'Missing request evidence');
  assert.ok(Array.isArray(checkpoints));
  assert.deepEqual(checkpoints.map(c=>c.phase),phases,'Missing or reordered phase');
  const first=checkpoints[0];
  nonEmpty(first.jobId,'The fixture must have a persisted job ID');
  nonEmpty(first.operationId,'The fixture must have a selected operation');
  assert.ok(Number.isInteger(first.operationCount)&&first.operationCount>=2,'Use a multi-operation fixture');
  nonEmpty(first.rawJob,'Capture the exact serialized IndexedDB record');
  assert.ok(first.rawJob.includes(testId),'Persist a unique fixture marker in the raw record');
  assert.ok(first.legacyRaw===null||typeof first.legacyRaw==='string','Capture the legacy key or explicit absence');
  nonEmpty(first.profileId,'Use one dedicated browser profile');
  const previousProbes=new Set();
  const processIds=new Set();
  for(const point of checkpoints){
    const offline=point.phase.endsWith('-offline');
    const version=point.phase.startsWith('candidate')?'candidate':'baseline';
    assert.equal(point.origin,origin,'Origin changed mid-test');
    assert.equal(point.profileId,first.profileId,'Browser profile changed mid-test');
    nonEmpty(point.browserInstanceId,'Provide a fresh launcher ID per restarted browser');
    if(offline)assert.ok(!processIds.has(point.browserInstanceId),'Offline reopen must cold-start the browser');
    processIds.add(point.browserInstanceId);
    assert.equal(point.navigatorOnline,!offline,'Unexpected network state');
    assert.equal(point.workerControlled,true,'No active service worker controls the app');
    assert.equal(point.workspaceHash,expected[version].workspace,'Wrong workspace bytes encountered');
    assert.equal(point.workerHash,expected[version].worker,'Wrong active worker bytes encountered');
    assert.equal(point.jobId,first.jobId,'Opened a different job');
    assert.equal(point.operationId,first.operationId,'Restored the wrong selected operation');
    assert.equal(point.operationCount,first.operationCount,'Operation count changed');
    assert.equal(point.rawJob,first.rawJob,'Durable job bytes changed');
    assert.equal(point.legacyRaw,first.legacyRaw,'Legacy storage bytes changed');
    if(offline){
      assert.equal(point.serverRequestsAfter,point.serverRequestsBefore,'Offline navigation reached the server');
      assert.ok(Number.isInteger(point.serverRequestsBefore)&&point.serverRequestsBefore>=0,'Missing loopback server request counter');
      assert.equal(point.workspaceFromServiceWorker,true,'Offline workspace did not come from the service worker');
      assert.equal(point.uncachedProbe?.failed,true,'Fresh uncached HTTP request did not fail offline');
      const probe=new URL(point.uncachedProbe.url);
      assert.equal(probe.origin,origin);
      assert.match(probe.pathname,/^\/__tapcalc_offline_probe__\/[a-z0-9-]{8,}$/);
      assert.ok(!previousProbes.has(probe.href),'Reuse of the offline control could hide caching');
      previousProbes.add(probe.href);
    }
  }
  for(const phase of phases)assert.ok(requests.some(r=>r.phase===phase),'Missing browser request evidence for '+phase);
  for(const entry of requests){
    assert.ok(phases.includes(entry.phase),'Unknown phase in request evidence');
    const u=new URL(entry.url);
    assert.equal(u.origin,origin,'External network request or production Shared Jobs attempt');
    assert.ok(['GET','HEAD'].includes(entry.method),'Backend writes are forbidden in this offline test');
  }
  return Object.freeze({verified:true,phases:phases.length,jobHash:digest(first.rawJob),checks:'local browser-run evidence only; not a physical iPhone signoff'});
}
