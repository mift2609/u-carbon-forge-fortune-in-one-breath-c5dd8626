// SPDX-License-Identifier: MIT
// Fortune in One Breath — one fortune line for a human living in 2026.
// Deterministic: writes the same fortune on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Your attention is the one thing no feed can take unless you hand it over.";

// The gate requires 1–80 characters of UTF-8 text, not only whitespace.
if (FORTUNE.length < 1 || FORTUNE.length > 80 || !FORTUNE.trim()) {
  throw new Error(`Fortune is ${FORTUNE.length} characters; the gate needs 1–80.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
