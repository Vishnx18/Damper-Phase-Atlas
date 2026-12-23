import {cpus} from 'node:os';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {study,integrate,contact} from '../src/phase.js';
const s=JSON.parse(readFileSync('examples/startup.json'));
const mode=process.argv[2];
if(!mode){
  const run=m=>JSON.parse(execFileSync(process.execPath,['benchmarks/run.js',m]));
  const atlas=run('atlas'),grid=run('grid');
  if(atlas.count!==grid.count)throw Error('default grid mismatch');
  console.log(JSON.stringify({cpu:cpus()[0].model,platform:process.platform,node:process.version,atlas,grid,
    depth:[0,1,2,3,4,5,6].map(d=>[d,...study(s,d).percent]),
    sensitivity:[.75,.9,1,1.1,1.25].map(support=>[support,...study({...s,support}).percent])},null,2));
}else{
  const run=()=>{
    const data=mode==='atlas'?study(s):null;
    let count=0;
    for(let p=0;p<180;p++){
      if(data?data.lo.some(([a,b])=>a<=p&&p<=b):integrate(s,p*Math.PI/180).some(([v,q],i,a)=>{if(!i)return false;const [x,y]=a[i-1],h=s.seconds/(a.length-1);return contact([x,x+y*h/3,v-q*h/3,v],s.gap)!==null;}))count++;
    }
    return count;
  };
  const ts=[];let count;
  for(let i=-3;i<15;i++){
    const start=performance.now();count=run();
    if(i>=0)ts.push(performance.now()-start);
  }
  ts.sort((a,b)=>a-b);
  console.log(JSON.stringify({warmups:3,trials:15,median_ms:ts[7],min_ms:ts[0],max_ms:ts[14],peak_RSS_KiB:process.resourceUsage().maxRSS,count}));
}
