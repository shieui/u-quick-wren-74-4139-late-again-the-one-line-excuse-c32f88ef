// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late to /output/entry.txt.
// Node 22 stdlib only. Deterministic: every run writes the exact same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I left on time, but my elevator stopped at every floor, and by the third one I was basically giving a tour.";

// Validate: exactly one line, one sentence, 1-140 characters, not only whitespace.
const chars = [...LINE];
if (LINE.trim().length === 0 || chars.length < 1 || chars.length > 140) {
  console.error(`entry line must be 1-140 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line must be a single line");
  process.exit(1);
}
const sentenceEnds = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !/[.!?]$/.test(LINE)) {
  console.error("entry line must be exactly one sentence");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
// Round-trip check: the file on disk must hold exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  console.error("written entry does not match the validated line");
  process.exit(1);
}
console.log(`wrote ${chars.length}-character entry to ${outPath}`);
