# Engineering-log “why” lines (author-tightened)

Single sentence each: what happened, what I did, why. Pasted into `log.html`.

| Issue | Line |
| --- | --- |
| **#308** | A happy-path test proves little for an outbox, so I forced failures between commit, claim, signal, and publish and kept five crash points as a regression gate. |
| **#316** | Easy ranking missed memory-leak faults every time it mattered (rank 6; 2 of 10 runs), so I added an allocation-trend signal and a revised prompt, then froze the result as Pass D before claiming anything about generalization. |
| **#318** | Pass D was tuned on its own test set, so I sealed new answer keys first and scored once against the frozen prompt, and reported that a signal-matched rule beat Gemini. |
| **#319** | I needed proof that remediations can't bypass policy or apply twice, so I wrote four safety invariants as tests and didn't call the path safe until all four passed. |
| **#321** | Load testing exposed two races: a losing approver crashed under concurrent approvals, and concurrent ingest split same-service incidents. I fixed them with a conditional update and an advisory lock, and pinned each with a regression test. |
| **#322** | A live model made no forbidden tool calls and the broker blocks them anyway, but planted text still corrupted its ranking in 10 of 10 runs, so I added a tripwire that ignores free text (LLM top-1 not in the rule's top-3), which covers only that attack class. |
| **#326** | Before making the repo public I added the license, documented what auth does and doesn't cover, and fixed the lint baseline and CI gates. |

## Notes from author

- **#308:** crash-point re-run verified already-merged work — design choice, not find-and-fix.
- **#321:** first storm run crashed; approval race vs ingest split kept separate; fix = conditional update + advisory lock.
- **#322:** live model 0 attempts; scripted checks show the block.
- **#319:** “as tests” (not “failing tests”) unless you restore that wording.
- **#326:** least interesting to readers — one line at bottom of log is enough.
