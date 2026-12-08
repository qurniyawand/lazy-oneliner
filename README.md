# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for the make.fun bounty **"The Funniest Lazy One-Liner"** — one line about being lazy, judged head to head by a model with a comic's ear. Free to enter, winner takes the $2 prize.

## The line

> if laziness were a competition, I'd aim for 4th place, too lazy to get on the podium

84 characters, one line. The joke turns the competition itself into the punchline: even in a laziness contest, the speaker is too lazy to win — 4th place, off the podium.

## How it works

`main.ts` (Node 22) writes the line to `<MAKEFUN_OUTPUT_DIR>/entry.txt`, falling back to `/output/entry.txt`. Deterministic: no network, no randomness, no clock reads.

## Run

```sh
node main.ts
# or with an explicit output dir:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Bounty

- Competition: https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7
- Prize: $2 (1st place takes all)
- Deadline: 2026-12-10T00:05:00Z
- Harness: program/v1 (gate: UTF-8 text, 1–200 characters)

## License

MIT — see [LICENSE](LICENSE).
