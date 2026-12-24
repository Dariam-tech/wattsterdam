# wattsterdam.nl

Static site (plain HTML, `assets/site.css`, no build step), deployed by Vercel on every push to `main`.

- How the team works, who decides what, the board and definitions of ready/done: `TEAM.md`.
- Agents: `.claude/agents/`. Figures and sources: `data/figures.md`.
- Writing and page rules: the `wattsterdam-site` skill. The house constructor on the homepage is the core of the site.
- GitHub: use the REST API (`gh api repos/Dariam-tech/wattsterdam/...`); GraphQL is not available.
- After changing the house builder, regenerate the prerendered block (`python3 -m http.server 8080`, then `python3 src/prerender/prerender.py`); never hand-edit between `<!-- prerender:start/end -->`.
- Public sources only; no personal names on the site or in public files.
