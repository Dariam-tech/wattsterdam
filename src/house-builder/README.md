# House builder source (not served as a page)

- `gen.py` draws the isometric houses and writes the design file `Main.dc.html` from `template2.html`.
- `build_site.py` turns `Main.dc.html` into the builder block on the homepage (between the `builder:start` / `builder:end` markers in `/index.html`).

Paths inside the scripts point to the working folders used when building; adjust before running.


**Since the December 2026 redesign** the builder block in `/index.html` is edited by hand: its markup uses classes from `/assets/site.css` instead of inline styles. Running `build_site.py` again would overwrite that with the old design. `gen.py` is still the source of the house drawings (scene SVGs); if you regenerate them, paste only the scene part into `index.html`.
