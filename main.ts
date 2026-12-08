// One Bold Line: Crypto and AI Predictions for 2027
//
// Writes one bold prediction line to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the line is a
// constant, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, AI agents will pay each other more in stablecoins than humans do — the first economy where buyer and seller are both software.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
