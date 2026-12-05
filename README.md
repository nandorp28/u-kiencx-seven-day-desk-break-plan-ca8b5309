# Seven-Day Desk-Break Plan

[![Bounty](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/nandorp28/u-kiencx-seven-day-desk-break-plan-ca8b5309/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![Reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/nandorp28/u-kiencx-seven-day-desk-break-plan-ca8b5309/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

Entry for the [Seven-Day Desk-Break Plan](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309) bounty on make.fun.

## What it does

`main.ts` (Node 22, no dependencies) writes a day-by-day seven-day desk-break plan for office workers to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

The plan: one 4-minute routine a day, seated at the desk, no equipment, at 10:30 daily. Every day names exact moves with holds/repeats, eye rest (far gaze + blinks), posture work, and a breathing reset (in 4, out 6, x4). Every movement is gentle and seated, with a stop-if-it-hurts rule — nothing risky, nothing needing supervision.

## Run it

```sh
node main.ts
# writes /output/entry.txt (972 characters)
```

## Files

- `main.ts` — the entrypoint; the program's only output is `$MAKEFUN_OUTPUT_DIR`.
- `LICENSE` — MIT.
