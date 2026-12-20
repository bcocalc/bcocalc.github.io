import assert from 'node:assert/strict';

// Playwright-compatible page. Call only from an already authorized isolated app runner.
export async function readWorkingCopy(page,{origin,legacyKey}){
  const u=new URL(origin);
  assert.equal(origin,u.origin);
  assert.equal(u.protocol,'http:');
  assert.ok(['127.0.0.1','localhost','[::1]'].includes(u.hostname));
  assert.equal(new URL(page.url()).origin,origin,'Refusing to read another website');
  assert.ok(typeof legacyKey==='string'&&legacyKey.length>0,'Provide baseline legacy storage key');
  return page.evaluate(async ({origin,legacyKey})=>{
    if(location.origin!==origin)throw Error('Origin changed before IndexedDB read');
    const name='tapcalc-pre-alpha-workspace-v1';
    if(!(await indexedDB.databases()).some(db=>db.name===name))throw Error('A saved-job database does not exist');
    const rawJob=await new Promise((resolve,reject)=>{
      const opening=indexedDB.open(name);
      opening.onupgradeneeded=()=>{opening.transaction.abort();reject(Error('Refusing to create or upgrade job storage'));};
      opening.onerror=()=>reject(opening.error);
      opening.onblocked=()=>reject(Error('Job database read blocked'));
      opening.onsuccess=()=>{
        const db=opening.result;
        try {
          const tx=db.transaction('workspace','readonly');
          const r=tx.objectStore('workspace').get('current');
          tx.oncomplete=()=>{db.close();resolve(r.result);};
          tx.onerror=()=>{db.close();reject(tx.error);};
          tx.onabort=()=>{db.close();reject(tx.error);};
        }catch(e){db.close();reject(e);}
      };
    });
    if(typeof rawJob!=='string'||!rawJob)throw Error('Expected existing persisted job bytes');
    const selected=document.querySelector('#operations [aria-current="true"]');
    const operationId=selected?.getAttribute('data-operation');
    const operationCount=document.querySelectorAll('#operations [data-operation]').length;
    if(!operationId||operationCount<2)throw Error('Open the distinctive multi-operation working copy before capture');
    return {rawJob,legacyRaw:localStorage.getItem(legacyKey),operationId,operationCount,
      navigatorOnline:navigator.onLine,workerControlled:Boolean(navigator.serviceWorker.controller)};
  },{origin,legacyKey});
}
