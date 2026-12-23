# Interview preparation

The implementation, study and evidence were AI-generated from the owner's brief. Describe personal replication only after doing it.

## 30 seconds

A vibration absorber clears its stops at zero starting phase, but another phase reaches contact before the startup ramp ends. Two simulations recover all starting phases. The application shows which phases cause contact and finds an excursion that ordinary sampling misses.

## Two minutes

Start with the short explanation. Draw the two masses, fixed support and symmetric clearance stops. Write the swept force as a combination of sine and cosine. For each instant the two relative displacements form a vector. Projecting it onto a unit vector gives a chosen starting phase. The norm bounds motion, and inverse cosine gives an interval of phases that can reach a stop.

The important complication is time between samples. Construct cubic segments from displacement and velocity. The endpoints give known contact phases and the control polygon bounds the rest. Merge the intervals and replay an individual phase by finding the first cubic crossing. The example gives about 14.212% phase coverage. An independent numerical integration agreed on 180 integer phases. No hardware accuracy is implied.

## Five minutes

Extend that explanation with three one-minute demonstrations.

1. Derive equal and opposite coupling forces. Show the relative acceleration equation and why the model is linear only before contact. Explain why the unconstrained solution is sufficient to identify first contact. Integrate instantaneous frequency to recover the chirp phase.
2. Draw the cubic control polygon. Positive weights sum to one so the largest absolute projection cannot exceed the largest projected control. Derive the two velocity handles by matching endpoint derivatives. Explain how subdivision tightens the enclosure. Distinguish geometric error from RK4 truncation.
3. Set 101°. Point to a first contact at 197.596 ms despite a largest sampled stroke below 2.2 mm. Explain the failure of a sign-only event scan. Compare 10.956 ms against 72.409 ms for the classification batch. Discuss why changing support or adding a nonlinear stop changes the conclusion.

## Fifteen questions with answers

1. **What is stroke?** Relative displacement of the absorber with respect to the primary mass.
2. **Why zero initial conditions?** They isolate forcing phase. A nonzero common initial state adds an independent homogeneous response.
3. **Why two solves?** All initial-phase forcings lie in the span of the sine and cosine sweeps.
4. **Why use the norm?** Cauchy–Schwarz bounds the projection and alignment attains equality.
5. **Why 180°?** A half-turn reverses sign without changing absolute travel.
6. **What does arc length measure?** The fraction of phase space reaching contact, with a probability interpretation only for uniform phases.
7. **Why merge intervals?** One phase can reach the gap at multiple times and must count once.
8. **Why use velocity?** It gives interpolation slopes and identifies stationary points.
9. **Why test derivative roots?** A threshold excursion can begin and end within one time step.
10. **Why RK4?** It is simple and fourth order for this smooth finite drive, subject to a stability restriction.
11. **Why DOP853?** Adaptive higher-order integration in relative coordinates checks the fixed-step absolute-coordinate implementation.
12. **What is the main cost?** Sorting arcs takes O(L log L) for L leaf segments.
13. **How much space?** O(N+L+D) for N steps, L leaves and recursion depth D.
14. **When does superposition fail?** After contact if motion is constrained or at any nonlinear interaction.
15. **What limits precision?** Integration error, near-tangency, floating point and the accuracy of assumed parameters.

## Ten follow-ups

1. How would asymmetric stops change the period?
2. Derive the arc for a nonzero homogeneous response.
3. Could an interval method bound the exact ODE solution?
4. What happens to crossing time sensitivity at grazing?
5. How would velocity jumps be represented after impact?
6. Can a single phase attain every envelope point?
7. How would you include uncertainty in ramp duration?
8. Can an online algorithm merge arcs without storing them all?
9. What if startup continues with a dwell at 14 Hz?
10. How would you test convergence for a discontinuous drive?

## Five exercises

Implement a wrapped arc test. Add irregular phase weights. Return first contact side. Compare RK2 convergence. Bound peak stroke with recursive subdivision.

## Five viva prompts

State the units of damping. Derive the phase integral. Explain a Bézier handle. Define first passage. Distinguish absolute from relative motion.

## Three evidence-based résumé options

- AI-assisted transient vibration study classified 180 starting phases with agreement against an independent DOP853 calculation.
- AI-generated two-history method took 10.956 ms median versus 72.409 ms for 180 direct runs on the recorded host.
- AI-assisted solver identified a 197.596 ms crossing missed by displacement samples spaced 0.5 ms apart.
