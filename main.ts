// One Line Only: Your Cat's Honest Review of You
// Writes a single one-line cat review of its human to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Three stars: food arrives late, the laptop is warm, and the human locks the bedroom door right as my 3am zoomies peak.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the entry must be one line of 1-120 characters, not only whitespace.
if (REVIEW.length < 1 || REVIEW.length > 120) {
  throw new Error(`review must be 1-120 characters, got ${REVIEW.length}`);
}
if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  throw new Error("review must be a single non-empty line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
