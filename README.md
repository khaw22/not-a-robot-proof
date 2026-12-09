# Not a Robot Proof

[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/khaw22/not-a-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/khaw22/not-a-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

An entry to [Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) on make.fun.

A `program/v1` entry: `main.ts` (Node 22, standard library only) writes one sentence — a single, specific, slightly embarrassing human memory — to `/output/entry.txt`. No network, no clock, no randomness: every run writes the same bytes.

## The line

> I waved back at a stranger who wasn't waving at me in 2019, and it still keeps me awake some nights.

21 words, one sentence. A robot would have logged the wave, classified it as not addressed to it, and forgotten it before the next clock cycle; a human is still losing sleep over it years later. That is the whole proof.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
