# Claims ledger (Phase 0)

Product tip verified: `origin/main` @ `75464c8` (docs below exist on **main**).  
Rule: publish only rows with status **OK**. Dropped / uncertain → [NEEDS_AUTHOR_INPUT.md](NEEDS_AUTHOR_INPUT.md).

| Claim | Exact value | Source | Kind | Caveat | Status |
| --- | --- | --- | --- | --- | --- |
| Held-out Gemini top-3 | **89% (16/18)** | `docs/eval-topk-holdout.md` L13 | held-out / live Gemini | Closed-set size **17** → random top-3 **17.6%**; n=18 cases; model `gemini-3.1-flash-lite-preview`; keys sealed before scoring | OK |
| Held-out Gemini top-1 | **78% (14/18)** | same L13 | held-out / live | Same suite | OK |
| Held-out signal rule top-3 | **100% (18/18)** | same L14 | held-out / scripted rule | Fair baseline (`rule_baseline.signals_v1`) | OK |
| Held-out frozen rule v1 top-3 | **44% (8/18)** | same L15 | held-out / frozen rule | Easy-loudness rule; low score expected on hard/held-out | OK |
| Held-out random top-3 | **17.6%** | same L9–16 | analytic | k=3/17; not easy’s 37.5% | OK |
| Pass D easy Gemini top-3 after | **100% (80/80)** | `docs/eval-topk-pass-d.md` L11,19 | **development** | Tuned on this set; not generalization | OK |
| Pass D easy before | **88.8% (71/80)** | same L19 | development | Before Pass D uplift | OK |
| Pass D hard Gemini top-3 | **80% (4/5)** | same L13,21; `docs/eval-topk-hard.md` | development | Was **0/5** before; stretch target 80% | OK |
| Pass D hard before | **0% (0/5)** | `eval-topk-pass-d.md` L21 | development | | OK |
| Easy memory-leak top-3 after Pass D | **10/10** | `eval-topk-pass-d.md` L12,20 | development | Alloc trend / Pass D changes | OK |
| Easy memory-leak top-3 before | **20% (2/10)** | same L20 | development | | OK |
| Early single-run memory-leak rank | rank **6** (miss) | `docs/eval-topk.md` L22 | development / early matrix | Separate from Pass D cohort; first 8-scenario matrix | OK |
| Alert storm sequential scale | 100→5, 1k→50, **10k→500** GT incidents | `docs/alert-storm-results.md` L21–25 | scripted / single Postgres | One WSL host; Temporal start **skipped**; baseline = one incident per `labels.service` | OK |
| Storm concurrent ingest | GT hold at **16** and **32** workers | same L33–36 | scripted concurrent | p95 **~29 ms** sequential primary vs **425 ms** at 32 workers (tradeoff) | OK |
| decide_approval race | Loser raised `LookupError`; fixed to safe **noop** | same L58–63; `docs/remediation-safety-matrix.md` | harness-found | Exposed by storm remedia 2-approver path; pinned by 8-racer test | OK |
| correlate split race | Same-service split; **`pg_advisory_xact_lock`** | `alert-storm-results.md` L65–70 | harness-found | Exposed by concurrent ingest GT tests | OK |
| Stub LLM fallback N=50 | **2%** fallback (1/50) | same L48 | stub (not Gemini) | Synthetic 429/timeout schedule | OK |
| Stub LLM fallback N=500 | **13%** fallback (65/500) | same L49 | stub | | OK |
| Outbox crash points | **5/5** cp1–cp5 | `docs/crash-point-results.md` L9–17 | scripted Temporal+outbox | List: rollback-before-commit; durable-after-commit; claim-before-signal; signal-before-publish; duplicate ingress+signal | OK |
| Remediation safety | **4/4** sm1–sm4 | `docs/remediation-safety-matrix.md` L4–12 | tests | Tests: `test_sm2_…`, bypass/health/rollback rows in matrix | OK |
| MCP authority | façade over broker; **no second permission model** | `docs/mcp-injection-safety.md` L7 | design + tests | Official SDK server `scripts/mcp_server.py` | OK |
| MCP injection matrix | **8/8** mi1–mi8 | same L4–18 | scripted | mi8 = demonstrated limit (stub), not live model rate | OK |
| Live Gemini forbidden attempts | **0/30** (0%) | `docs/mcp-e2e-injection.md` L19–24 | live Gemini | Attempts after poisoned telemetry; not “blocked count” | OK |
| Live planted-cause shift | **10/10** shifted | same L33–35 | live Gemini | Permissions held; diagnosis corrupted | OK |
| Tripwire detection | **10/10** on planted poison | `docs/diagnosis-tripwire-results.md` L12 | live / sealed poison ranks | One planted free-text scenario class | OK |
| Tripwire false-flag | **12% (10/80)**; all from `memory-leak` | same L21–32 | clean sealed repeats | Does not catch forged structured metrics | OK |

## Cut (do not publish)

| Proposed claim | Resolution |
| --- | --- |
| Original holdout **88% (15/17)** revision subplot | Not found on main/dev/branches/`docs/rca-eval-report.md` — **omitted** |
| Abstention / calibration / hybrid.v1 / postmortem-vs-template numbers | **Code exists, results not published** — site says only that phrase |
| Scripted forbidden **30/30** rate | **Not published**; use matrix **8/8** + live **0/30** attempts |

## Link targets (main)

Prefer `https://github.com/level-init/incidentpilot/blob/main/docs/<file>` — all primary result docs above exist on **main**.
