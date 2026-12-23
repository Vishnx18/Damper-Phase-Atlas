# Damper Phase Atlas

**Day 006 · Computational mechanics · First contact during startup**

[Open live simulation](https://damper-phase-atlas.vercel.app/) · [Tested source](https://github.com/Vishnx18/Damper-Phase-Atlas/commit/bdde0e065fd24aa88189a9a6c7c56434aed8fdc4) · [Chromium checks](https://github.com/Vishnx18/Damper-Phase-Atlas/actions/runs/51421854716) · [Offline app](dist/index.html) · [Prior work](NOVELTY.md)

Can a startup pass a clearance check at one phase and hit a stop at another? Two transient simulations cover every initial phase of the same swept sine. The solver encloses the phases that reach either stop, reports the first crossing for a chosen phase and reconstructs the worst free motion.

## Try it

Leave the ramp at 200 ms and clearance at 2.2 mm. At 0° the simulated stroke stays below the limit. Select **Replay peak phase** to see contact. Then set the phase to 101°. A brief excursion between adjacent samples reaches a stop even though every stored displacement falls below the limit.

The fraction of a half-turn that reaches contact is about 14.212% for this example. The bounds apply to interpolated motion. The chart shows unconstrained continuation beyond contact. It cannot predict impact forces or establish operating limits.

![Computed startup phase intervals and stroke trace in Chromium](assets/study.png)

## Reproduce

Use Node 24 with no runtime packages and Python 3.12 in a fresh virtual environment for the independent reference.

```sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/startup.json > result.json
node benchmarks/run.js
python -m pip install -r tests/requirements.txt playwright==1.62.0
python tests/reference.py
python -m playwright install chromium
python tests/browser.py
```

## Attribution

Vishnu Karthick Pandian C · B.Tech Mechanical Engineering · Amrita Vishwa Vidyapeetham, Coimbatore. AI generated the implementation, experiments, tests and documentation under the owner's mission. No personal replication claimed. [Day 005](https://github.com/Vishnx18/Damper-Band-Auditor/tree/7a75eee5e97e5c2897822c996fd397131412d6f9) supplies cartridge 14 parameters, style and workflow conventions. The new transient solver runs independently.

[Verification](VALIDATION.md) · [Timing](BENCHMARKS.md)

[Report](docs/Report.md) · [Theory](THEORY.md) · [Architecture](ARCHITECTURE.md) · [Learning plan](LEARN.md) · [Interview](INTERVIEW.md) · [Changes](CHANGELOG.md)
