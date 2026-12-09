# Bounty checklist — “Best Excuse Wins”

Bounty: `u-cukimbekk-best-excuse-wins-ff0b70e9` · $2 · free entry ·
opens **9 Dec 2026 00:01 UTC (07:01 WIB)** · closes
**10 Dec 2026 00:01 UTC (07:01 WIB)**.

## The brief, item by item

| Brief item | Where it lives | Status |
| --- | --- | --- |
| One program (`main.ts`) writes one text to `/output/entry.txt` | `main.ts` | ✅ |
| 1–140 chars, UTF-8, non-blank | The excuse: 127 chars | ✅ |
| One sentence, one excuse | Single sentence, single excuse | ✅ |
| The excuse is funny | Every clause cancels the one before it | ✅ |
| Public repo, created after the opening, MIT license | Repo recreated 9 Dec 2026 after 00:01 UTC; `LICENSE` | ✅ |
| `.makefun/owner.json` names the payout wallet | `.makefun/owner.json` | ✅ |
| Transcripts of the sessions that built it | `transcripts.tar.gz` (bundled from the in-window session) | ✅ |
| No network, no secrets, deterministic | `main.ts` — stdlib only, same bytes every run | ✅ |

## The excuse

> I finished it three days ago, then spent the next three days looking for
> the file, which is how I found out I never started it.

## Local verification log

- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/entry.txt`, 127 bytes,
  valid UTF-8, single sentence; two runs byte-identical (deterministic).
- Kit check: see `STATUS.md` in the parent directory.
