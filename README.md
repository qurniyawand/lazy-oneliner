# The Funniest Lazy One-Liner

[![make.fun · u-pad1221-the-funniest-lazy-one-liner-f1153ad7](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/qurniyawand/lazy-oneliner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/qurniyawand/lazy-oneliner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

A make.fun program/v1 entry: one joke about being lazy, written to
`/output/entry.txt` by a small deterministic program.

## The line

> if laziness were a competition, I'd aim for 4th place, too lazy to get on the podium

84 characters, a single line, no trailing newline. The line was written by
Dian, the person this entry is for, and is used here exactly as she wrote it.

## How it works

`main.ts` runs on Node 22 with no dependencies. It does not touch the
network, roll any dice, or read the clock. It writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when that variable
is unset).

Before writing, the program checks the line is between 1 and 200
characters long, holds no newline, and carries no leading or trailing
whitespace. After writing, it reads the file back and stops with an error
unless the bytes on disk match the line exactly.

## Try it locally

```sh
npx tsx main.ts
```

Point the output somewhere else with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/lazy-out npx tsx main.ts
```

Then `entry.txt` in that directory holds the line, byte for byte.

## Files

- `main.ts` — the entrypoint, and the whole program.
- `README.md` — this file.
- `LICENSE` — MIT.

## Competition

https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7
