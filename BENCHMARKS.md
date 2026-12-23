# Benchmark protocol

[Runner](benchmarks/run.js) · [Measurements](benchmarks/results.json). Node 24.24.0, Linux, Intel Xeon Platinum 8573C. Separate processes, three warmups and 15 timed trials each. Monotonic wall time excludes launch, rendering, serialization and the independent Python comparison. Peak resident memory includes the VM and warmups.

|Default study|Median ms|Range ms|Peak RSS KiB|
|---|---:|---:|---:|
|Two histories, interval construction and 180 inner-set lookups|10.956|7.711–50.291|55,764|
|180 independent RK4 integrations and cubic checks|72.409|66.923–121.730|61,552|

Both counted 26 hits. The 6.61× median ratio concerns this classification batch. An unresolved angle in the outer set alone needs replay for a final decision. No such integer phase occurred here. Runtime depends on the number of segments near the gap, subdivision depth, host load and garbage collection. Sensitivity rows are stiffness, lower percentage and upper percentage. Depth rows replace stiffness with subdivision count.
