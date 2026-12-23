# Verification · 24 December 2026

All signals are simulated. The example uses the 9.4 Hz absorber, nominal stiffness and a 100 N drive swept from 6 to 14 Hz in 0.2 s. The illustrative gap of 2.2 mm was chosen after exploring ramp lengths to demonstrate phase sensitivity. Day 005 used a different speed range and 6 mm clearance.

## Independent comparison

[Python reference](tests/reference.py) integrates each integer phase from 0° to 179° in primary and relative coordinates with SciPy DOP853. Relative velocity zeros bracket displacement extrema. Brent refinement finds first contact within each monotone interval. Tolerances are 1e−11 relative, 1e−14 absolute, maximum step 2 ms. The reference and the RK4 implementation agreed on 26 contacts and 154 misses. The largest first-time difference was 3.10e−8 s against a 1e−7 s tolerance.

For this fixture, refining local displacement maxima and solving for phase at the gap gave 100.973085° and 126.554815°. The largest deviation from an inner edge was 0.000048° against a 0.001° tolerance. One reference edge lies just outside the interpolant enclosure. The geometric bounds do not absorb time integration error. [Raw results](benchmarks/reference.json) include the entire refinement series.

|Steps per second|Max sampled displacement error at 115° (mm)|First contact error (s)|
|---:|---:|---:|
|250|4.79e−4|1.15e−5|
|500|2.95e−5|6.01e−7|
|1000|1.84e−6|3.60e−8|
|2000|1.14e−7|2.18e−9|
|4000|7.13e−9|1.30e−10|

Displacement errors fall by about 16 on step halving. Increasing Bézier subdivision from zero to four reduces the width of the phase-fraction enclosure from 0.07155 to 0.000082 percentage points. This separately tests interpolation geometry. At 90% nominal stiffness the fraction is about 60.11%, at 110% it is zero.

## Failure and repair

At 101° both a direct threshold event scan and a sampled baseline missed the excursion. At 2 kHz the largest grid value is 2.199835 mm, yet cubic replay crosses at 197.5963 ms. The comparison solver now brackets between extrema and the benchmark uses cubic detection for every directly integrated phase. The regression explicitly requires below-limit samples and a crossing. Twenty Node tests also cover tangency, symmetry, invalid inputs, empty and full sets, CLI, controls and export. A clean rerun matched HTML, CLI and reference data. Common credential formats and workspace paths were scanned. The application has no third-party runtime packages.

[Linear stability check](benchmarks/stability.py) evaluated the RK4 amplification polynomial on all four eigenvalues at 51 support settings and five integration rates. The [maximum at each rate](benchmarks/stability.txt) was below one. This checks homogeneous modal stability for those inputs only.
