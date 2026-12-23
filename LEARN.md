# Find the crossing the samples missed

## Prerequisites and intuition

Review Hooke's law, damping force, second-order ODEs, vector projection, cosine subtraction and cubic derivatives. A tuned absorber moves relative to the main structure. End stops respond to the difference y−x. Two large absolute motions can cancel. Measure in metres internally and multiply by 1000 once for mm.

## Trace the code

1. In examples/startup.json, 0.2 seconds at 2 kHz gives 400 steps and 401 stored nodes. Integrate frequency from 6 Hz to 14 Hz. The resulting phase is quadratic in time and accumulates two cycles.
2. In src/phase.js, integrate converts two second-order equations into four first-order equations. The spring and dashpot coupling acts on the two masses with opposite signs. Follow one midpoint stage in RK4.
3. Expand cos(θ−φ) as cos θ cos φ + sin θ sin φ. Linearity lets study combine two solutions without solving again at every phase. The largest absolute projection equals the response vector length.
4. Draw a unit circle. For a 3 mm response vector along the first axis and a 1.5 mm gap, the limiting cosine is 0.5. The arc has half-width 60°. Absolute travel repeats after 180°, so wrap and merge the pieces.
5. In visit, inspect the four control points. Only endpoints must lie on the curve. Bounding all four projections encloses possible crossings. Splitting narrows the uncertainty. See [the derivation](THEORY.md).
6. In contact, differentiate the cubic and split it at extrema. A motion can cross and return without a change in the signs of endpoint margins. In src/app.js use 101° to reproduce this case, then inspect the downloaded first value and trace.
7. Compare against tests/reference.py. This uses a different coordinate system and detects extrema using relative velocity. The two solvers still share the physical assumptions.

## Personal practice

Spend five minutes deriving the drive angle, seven on superposition, eight reconstructing the 101° event, five varying support and five explaining the difference between interpolation and ODE accuracy. No completion recorded.

**Implement personally** a contact-side indicator, a stop-gap sensitivity plot and a phase weighting function with a normalization test.

**Debugging challenge** — On a scratch branch replace the cubic check with sample-only thresholding. Predict which test fails. Recover the missed event, restore the original solver and run all tests.

**Quiz** — Why two histories? Why half a circle? Can a tighter outer interval compensate for a poor integration step? Answers are two independent forcing components, sign reversal at 180° and no because the interpolant itself changes with step size.

**Common pitfalls** include treating instantaneous frequency times time as phase, measuring absolute absorber motion and using the free trace after impact as a physical trajectory. Fixture clearance and startup planning motivate the study. Read Gavin and the motion-limiting paper in the [report](docs/Report.md#references).
