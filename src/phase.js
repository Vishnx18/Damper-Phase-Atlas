/** Day 005 cartridge 14, SI units internally. Angle convention cos(theta - phase). */
const {PI,cos,sin,hypot,acos,atan2}=Math;
const w=20*PI, K=100*w*w, C=3*w, k=5*(.94*w)**2, d=10*.14*.94*w;
const valid=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
function validate(s){
  if(!s||!valid(s.seconds,.1,3)||!valid(s.support,.75,1.25)||!valid(s.gap,.01,20)
    ||!valid(s.phase,0,360)||!Number.isInteger(s.rate)||!valid(s.rate,250,8000))
    throw new RangeError('Check ramp duration, support, clearance, phase and sample rate');
}
/** First-order state [x, y, vx, vy] for one unit quadrature of the 100 N load. */
export function integrate(s,phase=0){
  validate(s);
  if(!Number.isFinite(phase))throw new RangeError('Invalid phase');
  const n=Math.ceil(s.rate*s.seconds),h=s.seconds/n;
  const f=(t,[x,y,v,q])=>{
    const force=100*cos(2*PI*(6*t+4*t*t/s.seconds)-phase);
    const coupling=k*(y-x)+d*(q-v);
    return [v,q,(force-K*s.support*x-C*v+coupling)/100,-coupling/5];
  };
  const out=[];
  let state=[0,0,0,0];
  for(let i=0;i<=n;i++){
    const t=i*h;
    out.push([1000*(state[1]-state[0]),1000*(state[3]-state[2])]);
    if(i===n)break;
    const add=(a,m)=>state.map((v,j)=>v+m*a[j]);
    const a=f(t,state),b=f(t+h/2,add(a,h/2)),c=f(t+h/2,add(b,h/2)),e=f(t+h,add(c,h));
    state=state.map((x,j)=>x+h*(a[j]+2*b[j]+2*c[j]+e[j])/6);
  }
  return out;
}
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
function halves([a,b,c,d]){
  const p=mid(a,b),q=mid(b,c),r=mid(c,d),u=mid(p,q),v=mid(q,r),z=mid(u,v);
  return [[a,p,u,z],[z,v,r,d]];
}
const angle=([a,b])=>((atan2(b,a)*180/PI)%180+180)%180;
function arcs(v,gap,into){
  const m=hypot(...v);
  if(m<gap)return;
  const c=angle(v),h=acos(gap/m)*180/PI;
  if(c<h)into.push([0,c+h],[180+c-h,180]);
  else if(c+h>180)into.push([c-h,180],[0,c+h-180]);
  else into.push([c-h,c+h]);
}
export function union(arcs){
  const out=[];
  for(const [a,b] of arcs.sort((p,q)=>p[0]-q[0])){
    const last=out.at(-1);
    if(!last||a>last[1])out.push([a,b]);
    else last[1]=Math.max(last[1],b);
  }
  return out;
}
const width=a=>a.reduce((w,[l,r])=>w+r-l,0);
const dot=([a,b],p)=>a*cos(p)+b*sin(p);
/** Earliest absolute clearance crossing of a scalar cubic, split at extrema. */
export function contact(ctrl,gap){
  const [a,b,c,d]=ctrl;
  if(Math.abs(a)>=gap)return 0;
  if(ctrl.every(x=>Math.abs(x)<gap))return null;
  const A=d-3*c+3*b-a,B=3*(c-2*b+a),C=3*(b-a);
  const val=t=>((A*t+B)*t+C)*t+a;
  const delta=B*B-3*A*C;
  const q=-B-(B<0?-1:1)*Math.sqrt(Math.max(0,delta));
  const cuts=(delta<0?[]:A===0?[-C/(2*B)]:[q/(3*A),C/q]).filter(x=>x>0&&x<1).sort((a,b)=>a-b);
  let l=0;
  for(let r of [...cuts,1]){
    if(Math.abs(r===1?d:val(r))>=gap){
      for(let i=0;i<44;i++){
        const m=(l+r)/2;
        if(Math.abs(val(m))>=gap)r=m;else l=m;
      }
      return r;
    }
    l=r;
  }
  return null;
}
export function study(s,depth=4){
  validate(s);
  if(!Number.isInteger(depth)||depth<0||depth>6)throw new RangeError('Invalid subdivision depth');
  const A=integrate(s),B=integrate(s,PI/2),n=A.length-1,h=s.seconds/n;
  const phi=s.phase*PI/180,inner=[],outer=[],trace=[];
  let first=null,peak=0,upper=0,witness=0,when=0;
  const pos=i=>[A[i][0],B[i][0]];
  const handle=(i,r)=>[A[i][0]+r*h*A[i][1]/3,B[i][0]+r*h*B[i][1]/3];
  function visit(ctrl,t,dt,left){
    const bound=Math.max(...ctrl.map(v=>hypot(...v)));
    if(left&&(bound>=s.gap||bound>peak)){
      const [p,q]=halves(ctrl);
      visit(p,t,dt/2,left-1);visit(q,t+dt/2,dt/2,left-1);return;
    }
    upper=Math.max(upper,bound);
    for(const i of [0,3]){
      const v=ctrl[i],m=hypot(...v);
      if(m>peak){peak=m;witness=angle(v);when=i?t+dt:t;}
      arcs(v,s.gap,inner);
    }
    if(bound>=s.gap)for(const v of ctrl)arcs(v,s.gap,outer);
  }
  for(let i=0;i<=n;i++){
    const v=pos(i);
    trace.push([i*h,dot(v,phi),hypot(...v)]);
    if(i===n)break;
    const ctrl=[v,handle(i,1),handle(i+1,-1),pos(i+1)];
    if(first===null){
      const tau=contact(ctrl.map(x=>dot(x,phi)),s.gap);
      if(tau!==null)first=(i+tau)*h;
    }
    visit(ctrl,i*h,h,depth);
  }
  const lo=union(inner),hi=union(outer);
  return {inputs:s,depth,peak,upper,witness,when,first,lo,hi,percent:[width(lo)/1.8,width(hi)/1.8],trace};
}
