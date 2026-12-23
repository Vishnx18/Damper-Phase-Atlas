# Initial phase and first stop contact in a finite speed ramp

**Day 006 · 24 December 2026 · Simulation study**

## Abstract

A zero-phase run of a two-mass system stayed below a 2.2 mm gap. About 14.212% of starting phases reached that gap before a 200 ms sweep ended. A continuous-phase calculation using two numerical trajectories agreed with 180 independent classifications.

## Problem and motivation

A steady-state check cannot identify first contact after switching on a swept drive. Individual transient runs can miss both an adverse initial phase and a short excursion between time steps. [Prior work](../NOVELTY.md) includes swept-sine test tools and damper design with elastic stops. This study estimates the set of initial phases that enter contact by a specified deadline, without modeling rebound.

## Formulation and method

For relative travel r, clearance g and duration T, calculate

$$
\mathcal C=\{\phi\in[0,\pi):\max_{0\le t\le T}|r(t,\phi)|\ge g\}.
$$

[Theory](../THEORY.md) derives the governing equations, phase reduction and convex bounds. The [implementation](../ARCHITECTURE.md) integrates two quadratures, constructs cubic curves and merges phase intervals from their control polygons. A separate projection and root search computes first entry for a chosen angle.

## Experimental design

Keep the 9.4 Hz, 14% damped absorber from [the previous study](https://github.com/Vishnx18/Damper-Band-Auditor/tree/7a75eee5e97e5c2897822c996fd397131412d6f9). Use a 100 kg primary mass, a 5 kg attachment and a 100 N chirp from 6 to 14 Hz, starting at rest. Clearance and duration were selected after exploratory runs to demonstrate a missed contact. There are no experimental measurements.

## Results

With nominal support, phase zero gives 2.03170 mm peak motion. The worst free stroke reaches 2.24411 mm at about 115.176° at ramp end. The interpolated inner and outer phase measures span 14.212040% to 14.212121%. The independent reference locates edges at 100.973085° and 126.554815°. At 101° the first crossing occurs near 197.596 ms even though every saved sample is below the gap. The largest discrepancy among 26 direct first-contact times is 31 ns. This reflects numerical agreement on one fixture and does not imply physical timing accuracy.

The [timed comparison](../BENCHMARKS.md) gave 10.956 ms for the two-history calculation versus 72.409 ms for 180 separate simulations. [Validation](../VALIDATION.md) documents convergence, failed initial event detection and sensitivity to stiffness.

## Limitations and next experiment

Support stiffness is fixed for each run. Phase coverage depends strongly on stiffness. The results exclude contact forces, rebound, subsequent dwell, nonzero initial motion and frequency-dependent forcing. Near tangency the interpolation error can dominate geometric uncertainty. A follow-up should independently bound integration error or introduce a unilateral compliant stop and test energy balance after impact.

## References

- [H. P. Gavin, Tuned Mass Dampers](https://people.duke.edu/~hpgavin/StructuralDynamics/TunedMassDamper.pdf)
- [Elastic motion-limiting stoppers in damper design](https://onlinelibrary.wiley.com/doi/10.1002/eqe.4232)
- [SciPy solve_ivp and event detection](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html)
