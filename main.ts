// Entry for "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line of plain text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No trailing newline: the line is the whole file, exactly as written.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The line: a name and the one specific reason behind it.
// Static earned his name in winter, one nose-zap at a time.
const line =
  "Static, because every winter evening he rubs himself on the rug, zaps my nose, and sits there looking proud of it.";

// The gate allows 1 to 280 characters; keep the line honest and short.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The file is still written; a chmod failure must not fail the run.
}
