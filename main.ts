// Release Notes From Real Life — one brutally honest changelog line.
//
// Writes a single changelog entry for an everyday habit (the chair that
// quietly became a wardrobe) to <output dir>/entry.txt. Deterministic:
// the same line every run, no input, no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v1.2.0 [BUG-014]: Chair silently reclassified as wardrobe after 14 jackets. Sitting remains unsupported.";

// The gate requires 1-160 UTF-8 chars, not only whitespace. Fail loudly
// instead of writing an entry that cannot pass.
if (LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 non-blank chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify: the file must hold exactly the line we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error(`verification failed: ${outPath} does not match the entry line`);
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
