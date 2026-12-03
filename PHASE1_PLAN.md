# Phase 1 — information architecture (**approved with changes**)

Keep current hero tone + “How it works”; extend into a multi-page static brochure.

**Approval deltas:** first-person singular (“I”); Limitations link in the hero; every tripwire “10/10” shares a sentence with one planted scenario, 12% false-flag, and forged-metrics limit; abstention / hybrid / postmortem stay “code exists, results not published” until sealed docs merge to product main; omit unverifiable 15/17 subplot.

## Pages

| Page | File | One-paragraph purpose |
| --- | --- | --- |
| Home | `index.html` | 60-second story: what IP is, alert→…→eval flow, 3–4 proof stats **with baselines/context** linking to product `docs/` on `main`, demo placeholder + link to demo script, nav to deep dives. |
| Findings | `findings.html` | Fixed-schema cards (Expected / Happened / Found / Changed / Evidence). Cover: held-out LLM vs rule; Pass D memory-leak (dev-only); two concurrency bugs; storm curve; outbox 5 crash points; MCP red-team + tripwire; disclose scoring limits. |
| Design decisions | `decisions.html` | Short ADR cards from repo docs: sealed GT/pins; evidence-cited hypotheses; outbox vs direct publish; Temporal queues; rules-first hybrid; closed-set ranking; MCP façade; safe noop vs error on losing approver. |
| Engineering log | `log.html` | Dated timeline from git/PRs/issues (#308 crash points → #316 Pass D → #318 holdout → #319 safety → #321 storm → #322 MCP/tripwire → hygiene). Failures and redesigns first. |
| Evaluation | `evaluation.html` | Methodology: sealed GroundTruth, pins, development vs held-out, frozen `pass-d` / `topk-rca.v2`, what “closed set” means. |
| Limitations | `limitations.html` | Prominent: self-authored sim, small service count, closed-set, single-node storm, concurrency baseline, tripwire one poison class, stub vs live model, rule can beat LLM on holdout. |
| Reproduce | `reproduce.html` | Each `make` target (holdout, storm, crash-point, remedia matrix, mcp matrix/e2e, tripwire) → what it shows + expected artifact path. |
| Architecture | `architecture.html` | Inline SVG (no external requests): control plane vs eval isolation, queues, MCP→broker. Short “what’s next” from unfinished-surfaces / open Epic Q leftovers only if evidenced. |

## Shared craft

- Static HTML/CSS only; **self-hosted fonts** (system stack or checked-in woffs — **no Google Fonts CDN** per brief).
- Light + dark via `prefers-color-scheme` + optional toggle; mobile-first; accessible headings/contrast.
- Product UI tokens preserved where possible without remote font loads.
- Every number → ledger OK row + deep link to `blob/main/docs/…`.

## Explicitly not on v1 site

- Abstention/calibration/hybrid.v1 / postmortem-vs-template rates — **code exists, results not published** (add only after sealed docs on product main).
- 15/17 revision subplot — omitted (unverifiable).
- Scripted 30/30 block rate — use matrix **8/8** + live **0/30** attempts.
- Live demo video embed without a URL from you (placeholder + DEMO_SCRIPT.md OK).

