# IncidentPilot site

Public **story** landing for [IncidentPilot](https://github.com/level-init/incidentpilot)
(Q3 / #294). Brochure-only — the product lives in the product monorepo.

## Live URL

GitHub Pages: <https://level-init.github.io/incidentpilot-site/>

## Pages

| File | Role |
| --- | --- |
| `index.html` | 60s story + proof stats with baselines + Limitations in hero |
| `findings.html` | Expected / Happened / Found / Changed / Evidence |
| `decisions.html` | ADR-style choices |
| `log.html` | Failures first (bug → found → fix → test) |
| `evaluation.html` | Methodology |
| `limitations.html` | Caveats |
| `reproduce.html` | Make targets → artifacts |
| `architecture.html` | Inline SVG |

Claims gate: [CLAIMS_LEDGER.md](CLAIMS_LEDGER.md). Resolutions: [NEEDS_AUTHOR_INPUT.md](NEEDS_AUTHOR_INPUT.md). Demo shot list: [DEMO_SCRIPT.md](DEMO_SCRIPT.md).

## Local preview

```bash
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

## Deploy

Pushes to `main` publish via GitHub Pages (`.github/workflows/pages.yml`).
No git push until you ask.
