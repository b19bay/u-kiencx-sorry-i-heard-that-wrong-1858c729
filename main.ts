import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I heard 'wake me at seven' as 'wake everyone at seven.' Your whole contact list is awake and furious.";

// Gate: the entry must be one line of 1-140 characters (competition gate).
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  console.error("line fails the 1-140 single-line gate");
  process.exit(1);
}
if (LINE.length !== 108) {
  console.error(`expected exactly 108 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote entry.txt (${LINE.length} chars)`);
