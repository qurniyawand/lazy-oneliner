// The Funniest Lazy One-Liner — make.fun entry
// Writes one joke about being lazy to /output/entry.txt (program/v1 harness).
// Deterministic: no network, no randomness, no clock reads. Node 22.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "if laziness were a competition, I'd aim for 4th place, too lazy to get on the podium";

// Harness gate: /output/entry.txt must be 1-200 chars, a single line.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE !== LINE.trim()
) {
  throw new Error(`entry line must be 1-200 chars, single line; got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back: the file on disk must be exactly the line, no trailing newline.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(LINE);
