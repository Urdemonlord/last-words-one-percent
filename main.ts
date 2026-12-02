// Last words of a phone sitting at 1% battery since lunch.
// Writes the single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and verifies it round-trips intact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have been 1% since lunch. I stayed quiet so you would finally look at me.";

// Gate: the entry must be one plain line, 1-200 characters, no newline.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what we wrote must read back exactly as written.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt differs from entry");
}

console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
