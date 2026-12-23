"""Independent time integration in primary and relative coordinates."""
from scipy.integrate import solve_ivp
from scipy.optimize import minimize_scalar, brentq
import numpy as np
import json, subprocess, scipy
from pathlib import Path

s=json.loads(Path('examples/startup.json').read_text())
T=s['seconds']
gap=s['gap']
def direct(degrees):
    angle=np.deg2rad(degrees)
    w=2*np.pi*10
    a=.94*w
    def rhs(t,state):
        x,v,r,q=state
        dd=-(a*a*r+2*.14*a*q)
        force=np.cos(2*np.pi*(6*t+4*t*t/T)-angle)
        acc=force-s['support']*w*w*x-.03*w*v-.05*dd
        return v,acc,q,dd-acc
    def event(t,y):return y[3]
    sol=solve_ivp(rhs,[0,T],np.zeros(4),method='DOP853',rtol=1e-11,atol=1e-14,
                  events=event,max_step=.002,dense_output=True)
    assert sol.success
    # Bracket contact between successive stationary points to catch short excursions.
    margin=lambda t:gap-abs(1000*sol.sol(t)[2])
    prev=0.
    sol.hits=[]
    for t in [*sol.t_events[0],T]:
        if margin(t)<=0:
            sol.hits.append(brentq(margin,prev,t,xtol=1e-14))
            break
        prev=t
    return sol

runs=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {study} from './src/phase.js';
import {readFileSync} from 'node:fs';
const s=JSON.parse(readFileSync('examples/startup.json'));
console.log(JSON.stringify({timings:Array.from({length:180},(_,phase)=>study({...s,phase}).first),
levels:[250,500,1000,2000,4000].map(rate=>study({...s,rate,phase:115}))}));
"""]))
errors=[]
for angle,hit in enumerate(runs['timings']):
    events=direct(angle).hits
    assert (hit is not None)==bool(len(events)),angle
    if len(events):errors.append(abs(hit-events[0]))
assert errors and max(errors)<1e-7
sol=direct(115)
conv=[]
for level in runs['levels']:
    t,y,_=np.array(level['trace']).T
    conv.append([level['inputs']['rate'],float(max(abs(1000*sol.sol(t)[2]-y))),abs(level['first']-sol.hits[0])])
assert conv[-1][1]<1e-7 and conv[0][1]>1000*conv[-1][1]
def margin(angle):
    solve=direct(angle)
    y=lambda t:abs(solve.sol(t)[2])*1000
    grid=np.linspace(0,T,401)
    v=y(grid)
    candidates=[v[0],v[-1]]
    for i in np.where((v[1:-1]>v[:-2])&(v[1:-1]>=v[2:]))[0]+1:
        candidates.append(-minimize_scalar(lambda t:-y(t),bounds=(grid[i-1],grid[i+1]),method='bounded',options={'xatol':1e-13}).fun)
    return max(candidates)-gap
edges=[brentq(margin,100,102),brentq(margin,126,128)]
r=runs['levels'][3]
distance=max(abs(np.array(edges)-r['lo'][0]))
assert distance<.001
print(json.dumps(dict(numpy=np.__version__,scipy=scipy.__version__,direct_phases=180,contacts=len(errors),
 max_first_error_s=max(errors),reference_edges_deg=edges,max_inner_edge_error_deg=distance,
 zero_phase_mm=gap+margin(0),convergence=conv),indent=2))
