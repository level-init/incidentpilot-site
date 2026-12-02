# IncidentPilot site

Public **story** landing for [IncidentPilot](https://github.com/level-init/incidentpilot)
(Q3 / #294). This repo is brochure-only — the product (API, workers, ops
dashboard, simulation, eval) lives in the product monorepo.

## Live URL

GitHub Pages: <https://level-init.github.io/incidentpilot-site/>

## Local preview

```bash
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

## Deploy

Pushes to `main` publish via GitHub Pages (workflow in `.github/workflows/pages.yml`).
