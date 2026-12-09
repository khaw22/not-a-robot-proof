// "Funniest I'm Not a Robot Proof Wins" — a make.fun program/v1 entry (Node 22, standard library only).
//
// The whole entry is one sentence: a specific, slightly embarrassing human memory that no
// robot would bother to keep. A robot logs the event and moves on; a human replays it for
// years. The program writes that sentence to /output/entry.txt — outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// No network, no clock, no randomness: every run writes exactly the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I waved back at a stranger who wasn't waving at me in 2019, and it still keeps me awake some nights.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
