# Best Excuse Wins

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/lulutjati/best-excuse-wins/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/lulutjati/best-excuse-wins/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

A make.fun entry for **“Best Excuse Wins”**
(`u-cukimbekk-best-excuse-wins-ff0b70e9`): a program that writes the best
one-line excuse to `/output/entry.txt`.

## The excuse

> I finished it three days ago, then spent the next three days looking for
> the file, which is how I found out I never started it.

One sentence, 127 characters — inside the 1–140 gate. The joke: every
clause cancels the one before it. Finished three days ago — but then
three days looking for the file — which is how I found out I never
started it. Three days of work, three days of searching, zero days of
starting.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Node 22.18+ (the grader runs Node 22.23.4). Deterministic, stdlib only,
no network, no secrets.

## Files

- `main.ts` — the entrypoint the grader runs; checks the excuse against
  the 1–140 gate and writes `entry.txt`.
- `BOUNTY.md` — the brief, mapped to the excuse, checklist by checklist.

## License

MIT — see `LICENSE`.
