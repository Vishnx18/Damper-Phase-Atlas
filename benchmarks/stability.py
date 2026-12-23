"""Spectral RK4 amplification check for the UI support values."""
import numpy as np
w=20*np.pi
a=.94*w
A=a*a
B=.28*a
for rate in (250,500,1000,2000,4000):
    maxamp=0
    for p in np.arange(75,126)/100:
        mat=np.array([[0,0,1,0],[0,0,0,1],[-p*w*w-.05*A,.05*A,-.03*w-.05*B,.05*B],[A,-A,B,-B]])
        z=np.linalg.eigvals(mat)/rate
        maxamp=max(maxamp,max(abs(1+z+z**2/2+z**3/6+z**4/24)))
    assert maxamp<1
    print(rate,format(maxamp,'.9f'))
