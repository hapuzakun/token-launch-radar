# Token Launch Radar — make.fun bounty token-radar-01

[![make.fun](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/hapuzakun/token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/hapuzakun/token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01)

Entry for the [make.fun Token Launch Radar bounty](https://make.fun/bounty/token-radar-01).

Prize $1,325 · deadline 2026-12-14 10:00 UTC · account @hapus-akun.

## What is in this repo

- `main.ts` — Node 22, stdlib only. Reads the sealed snapshot
  (`/input/snapshot.json`, or `--input <file|dir>` / `$MAKEFUN_INPUT_DIR`),
  scores every protocol that records no token, and writes the output
  deterministically (two runs, same bytes).
- `vendor/makefun-board.ts` — the official kit library, verbatim
  (`buildDossier`). Kit obtained 2026-12-11; this entry is re-run on the
  sealed snapshot (as_of 2026-11-14, 758 protocols, watchlist 40).
- `dashboard/` — static offline dashboard source: `index.html` + `app.css`
  + `app.js` (under 64 KB, no network, no external addresses). It reads
  `../data.js`, which `main.ts` writes beside `dashboard/` in the output.
- `screenshots/` — board, protocol detail, filtered view (3 PNGs).
- Generated `board.json` / `data.js` / `dossier.json` are not committed;
  the grader regenerates them into `/output` by running `main.ts`.
- `LICENSE` — MIT.

## Run

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json
```

The grader runs `node /bot/main.ts` with the sealed snapshot at
`/input/snapshot.json` and a writable `/output` (or `$MAKEFUN_OUTPUT_DIR`).
Output: `board.json`, `data.js`, `dashboard/`, `screenshots/`,
`dossier.json` (byte-for-byte `buildDossier(output, {text_max_bytes: 65536})`).

## Model (radar-3-calibrated)

implied = TVL x comparable x growth x maturity x breadth, where comparable
is the 20%-trimmed mean of log10(market-cap/TVL) of live-token peers in
the same category (min 5 peers, else the same estimator on all live
peers), clamped 0.05–1.50. The estimator was tuned honestly: median,
trimmed log-mean and shrinkage-toward-global comparables, factor
strengths (growth/maturity/breadth on/half/off) and clamp bounds were
compared under the same leave-one-out protocol below; only the estimator
change improved median |log10 error| (0.688 -> 0.633) and within-2x
coverage (23.8% -> 27.0%) together, with median predicted/actual staying
near 1 (0.98x), so the factors were left unchanged. Rank is by
implied value; score = 0.7 x value + 0.3 x signal is shown beside it, with
the full per-row formula breakdown and a 6-step farm plan with estimated
gas cost and time. Protocols that already record a token are set aside as
comparables, never ranked. All 40 official watchlist slugs are on the board.
See `board.json` → `model` / `comparables` for the full formula.

## Validation (leave-one-out, from the sealed snapshot itself)

The model is tested on the snapshot's own live-token protocols: each one's
actual market cap is predicted from its category peers excluding itself,
with the board's exact factors. `board.json` → `validation` carries the
result: live-token count, median error, within-2x/3x/5x coverage, the naive
global-median baseline for comparison, per-category calibration, top-10
sensitivity to the comparable clamp and to switching growth off, and the
band factor behind every row's `implied_low_usd` / `implied_high_usd`.
The dashboard shows the same evidence panel plus a top-10 spotlight.
Calibration prices protocols that already have tokens; it does not measure
launch probability — the board ranks launch-implied value.

Implied values are model estimates, not price predictions. A protocol on
the board records no token in the sealed snapshot; that is not proof it
has none. Not financial advice.

## Before submitting

1. Bundle the agent-session transcripts (see `TRANSCRIPTS.md`) and run the
   kit's `check` command.
2. Create a public GitHub repo created after the competition opened, with
   an OSI-approved license, the make.fun README badges + About topic, and
   `.makefun/owner.json` if the GitHub owner is not the linked login —
   or enter a source bundle instead.
3. Sign in as @hapus-akun and submit before 2026-12-14 10:00 UTC
   (max 5 submissions/day, 10 total; the last before the deadline is final).
