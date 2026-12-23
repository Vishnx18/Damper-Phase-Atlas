# Architecture

~~~mermaid
flowchart TD
  A[Validated startup case] --> B[Cosine history]
  A --> C[Sine history]
  B --> D[Vector Hermite segments]
  C --> D
  D --> E[Control polygon subdivision]
  D --> F[Scalar extremum and root search]
  E --> G[Arc union and peak witness]
  F --> H[First contact]
  G --> I[Chart and JSON]
  H --> I
  I --> J[Independent reference comparison]
~~~

- **src/phase.js** exports integrate, contact, union and study. The integrator takes radians internally. Study input phase is in degrees. The low-level union sorts its input in place.
- **src/cli.js** reads the supplied path or examples/startup.json and exits nonzero with a JSON error on invalid input. Ramp duration is 0.1–3 s, support 0.75–1.25, gap 0.01–20 mm, phase 0–360° and integer rate 250–8000 Hz. Use subdivision depth 0–6 through the module.
- **Output** includes trace rows of seconds, signed stroke and envelope in mm. First is seconds or null. Lo and hi are interval lists in degrees. Percent holds phase coverage bounds. Peak and upper bound the interpolated peak in mm. Witness and when give the lower-bound phase and time.
- **src/app.js** restricts inputs further and rounds phase replay to 0.1°. The plot connects stored samples. A contact marker uses cubic timing and may appear even when the sampled line stays below clearance.
- **scripts/build.js** embeds trusted code, settings and CSS in dist/index.html. Serve dist as the root. The application exports locally without credentials or external runtime packages. The portfolio database holds a separate public synthetic example.
- **tests/reference.py** uses a separate relative-coordinate implementation and checks model outputs from Node.
