// The Best Meal You Ever Had — make.fun entry
// Writes one sentence (at most 200 characters) about the best meal
// ever had to /output/entry.txt. Node stdlib only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The best meal I ever had was instant noodles at 2 a.m. on a cold night, eaten standing up in the kitchen, steam fogging my glasses, too good to sit down for.";

const MAX_CHARS = 200;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters; the gate allows 1-200`);
  }
  // The gate counts every character, so the entry must be exactly one
  // clean sentence: no line breaks, no leading/trailing whitespace.
  if (ENTRY !== ENTRY.trim() || /[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single sentence with no line breaks");
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars} characters, ${bytes} bytes)`);
}

main();
