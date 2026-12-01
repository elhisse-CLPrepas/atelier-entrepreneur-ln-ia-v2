import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const code=await readFile(new URL('../dist/service-worker.js',import.meta.url),'utf8');
function runtime(){
  const handlers={},stores=new Map(),messages=[];
  let skipped=0,claimed=0,fail=false;
  const caches={
    async open(name){if(!stores.has(name))stores.set(name,new Map());const entries=stores.get(name);return {put:async(key,value)=>entries.set(key,value),match:async key=>entries.get(key)};},
    async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);}
  };
  const self={registration:{scope:'https://example.test/app/'},location:{origin:'https://example.test'},
    clients:{matchAll:async()=>[{url:'https://example.test/app/',postMessage:m=>messages.push(m)}],claim:async()=>{claimed++;}},
    addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{skipped++;}};
  vm.runInNewContext(code,{self,caches,URL,Request,fetch:async request=>{if(fail)throw Error('offline');return new Response('cached '+request.url,{status:200});}});
  async function run(type,extra={}){let promise;handlers[type]({...extra,waitUntil:p=>promise=p,respondWith:p=>promise=p});return await promise;}
  return {run,stores,messages,setFail:()=>fail=true,get skipped(){return skipped;},get claimed(){return claimed;}};
}
test('download completes before activation and requires an explicit apply message',async()=>{
  const r=runtime();await r.run('install');assert.equal(r.skipped,0);
  assert(r.messages.some(m=>m.type==='CACHE_PROGRESS'&&m.done===m.total));
  await r.run('message',{data:{type:'APPLY_UPDATE'}});assert.equal(r.skipped,1);
});
test('failed download removes only its incomplete cache and preserves the old version',async()=>{
  const r=runtime();r.stores.set('previous-version',new Map());r.setFail();
  await assert.rejects(r.run('install'),/offline/);
  assert.deepEqual([...r.stores.keys()],['previous-version']);assert.equal(r.skipped,0);
});
test('cached navigation and known resources work offline, query strings included',async()=>{
  const r=runtime();await r.run('install');r.setFail();
  const page=await r.run('fetch',{request:{url:'https://example.test/app/?test=1',method:'GET',mode:'navigate'}});
  assert.match(await page.text(),/index.html/);
  const asset=await r.run('fetch',{request:{url:'https://example.test/app/assets/ln-ia.css?v=2',method:'GET',mode:'cors'}});
  assert.match(await asset.text(),/ln-ia.css/);
});
test('activation cleans only obsolete caches of this application scope',async()=>{
  const r=runtime();await r.run('install');
  const name=[...r.stores.keys()][0];const prefix=name.slice(0,name.lastIndexOf('-')+1);
  r.stores.set(prefix+'old',new Map());r.stores.set('another-app',new Map());
  await r.run('activate');assert.equal(r.claimed,1);assert(r.stores.has(name));assert(r.stores.has('another-app'));assert(!r.stores.has(prefix+'old'));
});
