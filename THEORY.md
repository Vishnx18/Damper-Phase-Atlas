# Finite-ramp contact geometry

## Two degrees of freedom

Use absolute displacements $x,y$ from equilibrium of the primary mass $M=100$ kg and absorber $m=5$ kg. The foundation is fixed. With $\omega_0=20\pi$ rad/s and $\omega_a=0.94\omega_0$, define $K=M\omega_0^2$, $C=0.03M\omega_0$, $k=m\omega_a^2$ and $d=0.28m\omega_a$. Support stiffness is $pK$ for a chosen constant multiplier $p$. The damping coefficient remains fixed. Before contact,

$$
M\ddot x+ C\dot x+pKx=100\cos(\theta-\phi)+k(y-x)+d(\dot y-\dot x),
\quad m\ddot y=-k(y-x)-d(\dot y-\dot x).
$$

Each term is in newtons using metres and seconds. All four initial conditions vanish. Integrating frequency $6+8t/T$ Hz gives $\theta=2\pi(6t+4t^2/T)$ over $0\le t\le T$. This is a switched-on constant-amplitude chirp, not an imbalance force. Symmetric stops are reached when $|r|=g$ for $r=1000(y-x)$ and clearance $g$ in mm. The free trajectory agrees with the constrained system until first contact. Its continuation cannot describe subsequent motion.

## Reduce the phase dimension

Solve at phases zero and $\pi/2$. By linearity and the angle subtraction identity,

$$
r(t,\phi)=v(t)\cdot e(\phi),\quad v=(r_0,r_{\pi/2}),\quad e=(\cos\phi,\sin\phi).
$$

Thus maximum absolute stroke at a fixed time is $\|v\|_2$, attained at its polar angle modulo $\pi$. When the norm reaches g, all phases reaching the gap at that time lie within half-width $\arccos(g/\|v\|_2)$ of that angle modulo $\pi$. Split wrapped arcs, sort and merge. The union over time answers whether contact occurred by the deadline. Phase length divided by $\pi$ is a fraction of angles. It is a probability only under uniform phase.

## From nodes to continuous time

For $\dot z=f(t,z)$ use classical RK4. With step h, evaluate slopes at the start, two midpoint predictions and one end prediction, using previous slopes and increments $h/2,h/2,h$. Advance by $h(k_1+2k_2+2k_3+k_4)/6$. Choose $N=\lceil T f_s\rceil$ and $h=T/N$. Store stroke and relative velocity for both histories.

On each step the cubic Hermite interpolant of v has Bézier controls

$$
P_0=v_i,\quad P_1=v_i+h\dot v_i/3,\quad
P_2=v_{i+1}-h\dot v_{i+1}/3,\quad P_3=v_{i+1}.
$$

The Bernstein weights $\binom3j u^j(1-u)^{3-j}$ are nonnegative and sum to one on the unit interval. For fixed phase the absolute projection therefore cannot exceed the largest absolute projection of a control. The two endpoint arc sets are attained and give an inner union. All four control arc sets give an outer union. The same convexity bounds the vector norm. Repeated midpoint averaging splits each segment into two equivalent cubics. Skip subdivision where the largest control norm is below clearance and cannot improve the peak witness. The inner union grows and the outer union shrinks under subdivision in exact arithmetic.

For one requested phase, project each control onto e. The scalar cubic has at most two derivative roots. Partition at those extrema, test signed values against both stops and bisect the earliest crossing for 44 iterations. This resolves short visits between stored nodes. Tangent equality counts as contact. Near a grazing event time error is sensitive to small displacement errors.

## Stability, error and complexity

With forcing removed the mechanical energy decreases at rate $-C\dot x^2-d(\dot y-\dot x)^2$. The explicit method is conditionally stable. For each eigenvalue of the first-order matrix, require $|1+z+z^2/2+z^3/6+z^4/24|\le1$ at $z=h\lambda$. At 250 Hz the drive has at least 17 samples per cycle. Sampling alone cannot prove stability. The verification series checks convergence against a separate adaptive method. Global RK4 and smooth cubic interpolation errors are fourth order on a fixed time interval. Subdivision tightens the geometry of the chosen cubic without correcting either time discretization or floating-point error.

With L leaf segments at depth at most D, $L\le N2^D$. Integration takes O(N), subdivision O(L), and sorting O(L log L) worst case. Space is O(N+L+D) for histories, arcs and stack. Independent replay of P phases costs O(PN). High rates and deep subdivision can use substantial memory. Defaults use 400 steps and four subdivisions.
