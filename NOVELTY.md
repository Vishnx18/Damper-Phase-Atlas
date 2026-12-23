# Search and contribution · 24 December 2026

Search queries across the public web, product descriptions, GitHub and indexed papers

- tuned mass damper stroke limit transient swept sine run up resonance initial phase first contact time
- site:github.com tuned mass damper transient chirp impact stops relative stroke simulation
- vibration software swept sine transient analysis frequency sweep initial phase time response stroke limits Simcenter Ansys
- unknown phase worst case transient response vibration sine sweep quadrature initial phase envelope phase interval first passage absorber
- tuned mass damper motion limiting stops impact research stroke constraint vibration absorber run-up
- swept sine initial phase sensitivity transient peak acceleration response quadrature worst phase bounds Bezier convex hull

- [Elastic motion-limiting stoppers](https://onlinelibrary.wiley.com/doi/10.1002/eqe.4232) addresses damper design with stops. [Boring bar damper bistability](https://www.sciencedirect.com/science/article/pii/S0022460X21005629) studies nonlinear constraints. This study asks only about entry into contact during a finite chirp.
- [Vibration Research Sine](https://vibrationresearch.com/vibrationview/sine/) describes swept and fixed-frequency testing and resonance detection. [GitHub physical TMD study](https://github.com/PiyushChoudhary-Git/Tuned-Mass-Damper) reports modeling and measurement. Neither public description reviewed establishes a continuous initial-phase contact set with inner and outer bounds.
- [Day 005](https://github.com/Vishnx18/Damper-Band-Auditor/tree/7a75eee5e97e5c2897822c996fd397131412d6f9) supplies the mechanical parameters, UI styling and CI conventions. Its steady-state stiffness envelope cannot resolve start phase or a contact deadline. Earlier portfolio work concerns static structures.

The testable addition is to enclose the union of contact-causing phases over a finite startup using two response histories and cubic control polygons, then replay a missed contact. Compare against fixed-phase simulations in VALIDATION.md. Basic superposition, RK4, swept sine analysis and convex bounds are established tools. This scoped search of public material cannot establish worldwide priority or exclude private equivalents.
