import {study} from './phase.js';
const el=id=>document.getElementById(id);
const num=id=>Number(el(id).value);
const label=(id,t)=>el(id).textContent=t;
let data;
function render(){
 try{
  const s={...defaults,phase:num('phase'),gap:num('gap'),seconds:num('ms')/1000,support:num('support')/100};
  data=study(s);
  const {trace,percent,first,witness,when,peak,upper,lo,hi}=data;
  label('duration',num('ms')+' ms');label('stiff',num('support')+'%');
  label('deg',s.phase.toFixed(1)+'°');label('limit',s.gap.toFixed(2)+' mm');
  label('message',(first===null?'No contact during ramp':'First contact at '+(first*1000).toFixed(3)+' ms')+' · '+s.phase.toFixed(1)+'° start · '+s.gap.toFixed(2)+' mm clearance');
  el('message').className=first===null?'':'warn';
  label('title','Peak across phases · '+peak.toFixed(3)+' mm');
  label('fraction',percent.map(v=>v.toFixed(5)).join(' – ')+'%');
  el('strip').innerHTML=lo.map(([a,b])=>'<span style="left:'+a/1.8+'%;width:'+(b-a)/1.8+'%"></span>').join('')+'<b style="left:'+s.phase/1.8+'%"></b>';
  el('compare').innerHTML=[['Peak phase',witness.toFixed(3)+'°'],['Time of witness',(when*1000).toFixed(3)+' ms'],['Cubic upper bound',upper.toFixed(5)+' mm']].map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('');
  el('intervals').innerHTML=[['Inner',lo],['Outer',hi]].map(([a,b])=>'<div><strong>'+a+'</strong>'+(b.map(pair=>pair.map(x=>x.toFixed(5)).join(' – ')).join(' &nbsp; / &nbsp; ')||'None')+'</div>').join('');
  const Y=v=>128-v*105/Math.max(s.gap,upper),X=t=>52+524*t/s.seconds;
  const points=(rows,k,m)=>rows.map(r=>X(r[0]).toFixed(2)+','+Y(m*r[k]).toFixed(2)).join(' ');
  let svg='<polygon fill="#27536a" points="'+points(trace,2,1)+' '+points([...trace].reverse(),2,-1)+'"/>';
  for(let j=0;j<=4;j++){
    const x=X(s.seconds*j/4);
    svg+='<path stroke="#456479" d="M'+x+' 12V244"/><text text-anchor="middle" x="'+x+'" y="262">'+(s.seconds*250*j).toFixed(1)+'</text>';
  }
  for(const v of [-s.gap,0,s.gap])svg+='<path stroke="'+(v?'#ffab68':'#6f8da0')+'" stroke-dasharray="5 4" d="M52 '+Y(v)+'H576"/><text x="46" text-anchor="end" y="'+(Y(v)+5)+'">'+v.toFixed(2)+'</text>';
  if(first!==null)svg+='<path stroke="#fff" d="M'+X(first)+' 10V244"/>';
  el('plot').innerHTML='<g fill="#cadce7" font-size="14">'+svg+'<polyline fill="none" stroke-width="3" stroke="#62efcc" points="'+points(trace,1,1)+'"/></g>';
  el('save').disabled=false;
 }catch(e){label('message',e.message);el('save').disabled=true;}
}
for(const id of ['phase','support','ms','gap'])el(id).oninput=render;
el('replay').onclick=()=>{el('phase').value=data.witness.toFixed(1);render();};
el('save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
 link.download='phase-atlas.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
render();
