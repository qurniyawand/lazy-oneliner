// The Funniest Lazy One-Liner — make.fun entry
// Writes one joke about being lazy to /output/entry.txt (program/v1 harness).
// Deterministic: no network, no randomness, no clock reads. Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "if laziness were a competition, I'd aim for 4th place, too lazy to get on the podium";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
