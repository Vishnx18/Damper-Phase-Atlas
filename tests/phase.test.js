import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync,spawnSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';
import {study,integrate,union,contact} from '../src/phase.js';
const s=JSON.parse(readFileSync('examples/startup.json')),r=study(s);
const near=(x,y,t=1e-9)=>assert.ok(Math.abs(x-y)<t,[x,y].join(' vs '));
test('initial rest',()=>assert.deepEqual(r.trace[0],[0,0,0]));
test('linear crossing',()=>near(contact([0,1,2,3],2),2/3));
test('interior tangency',()=>near(contact([0,1,1,0],.75),.5,1e-7));
test('negative contact first',()=>near(contact([0,-1,-2,-3],1),1/3));
test('outside control hull',()=>assert.equal(contact([0,1,1,0],2),null));
test('overlapping and disjoint arcs',()=>assert.deepEqual(union([[3,4],[1,2],[2,3],[8,9]]),[[1,4],[8,9]]));
test('superposition at arbitrary phase',()=>{
 const a=integrate(s,.63),d=study({...s,phase:.63*180/Math.PI});
 a.forEach(([x],i)=>near(x,d.trace[i][1]));
});
test('half turn symmetry',()=>near(study({...s,phase:115}).first,study({...s,phase:295}).first));
test('zero misses, witness contacts',()=>{
 assert.equal(r.first,null);assert.ok(study({...s,phase:r.witness}).first>0);near(r.peak,2.244112,1e-6);
});
test('between-sample excursion',()=>{
 const d=study({...s,phase:101});
 assert.ok(d.trace.every(t=>Math.abs(t[1])<s.gap));
 near(d.first,.197596275,1e-8);
});
test('successive enclosures nest in measure',()=>{
 let a=0,b=100;
 for(let j=0;j<=6;j++){
  const {percent:[l,h],peak,upper}=study(s,j);
  assert.ok(l>=a-1e-10&&h<=b+1e-10&&l<=h+1e-10&&peak<=upper);a=l;b=h;
 }
 assert.ok(b-a<.00002);
});
test('empty and complete contact sets',()=>{
 assert.deepEqual(study({...s,gap:10}).hi,[]);
 assert.deepEqual(study({...s,gap:1}).lo,[[0,180]]);
});
test('direct replay consistent with arc membership',()=>{
 for(const support of [.75,1,1.25]){
  const {lo,hi}=study({...s,support});
  for(let phase=0;phase<180;phase+=3){
   const hit=study({...s,phase,support},0).first!==null;
   const contains=([l,h])=>phase>=l&&phase<=h;
   if(hit)assert.ok(hi.some(contains));else assert.ok(!lo.some(contains));
  }
 }
});
for(const [key,x] of Object.entries({seconds:0,phase:NaN,support:Infinity,gap:-1,rate:12.3}))
 test('reject '+key,()=>assert.throws(()=>study({...s,[key]:x}),RangeError));
test('CLI replay and failure',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 for(const [k,value] of Object.entries({phase:0,gap:2.2,ms:200,support:100}))fields[k].value=value;
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.message.textContent,/No contact/);fields.replay.onclick();
 assert.match(fields.message.textContent,/First contact/);fields.save.onclick();
 assert.equal(JSON.parse(await blob.text()).trace.length,401);
 fields.gap.value=6;fields.gap.oninput();assert.match(fields.message.textContent,/No contact/);
});
