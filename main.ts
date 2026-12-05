// One Egg, One Legendary Breakfast
// A single crispy-edged egg over turmeric rice with sambal, fried
// shallots, cucumber and lime: one egg stretched by what a kitchen
// already holds. The program writes the plated photograph to
// /output/entry.png for the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const here = import.meta.dirname;
const plate = readFileSync(join(here, "breakfast.png"));

// The gate takes a whole PNG of at most 1 MiB: refuse anything else
// here rather than ship a plate the judge never sees.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!plate.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("breakfast.png is not a PNG");
}
if (plate.length > 1_048_576) {
  throw new Error(`breakfast.png is ${plate.length} bytes, over the 1 MiB gate`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.png"), plate);
} catch {
  // Outside the grading sandbox /output may not be writable; fall
  // back to a local output folder so the plate still lands.
  const localDir = join(here, "output");
  mkdirSync(localDir, { recursive: true });
  writeFileSync(join(localDir, "entry.png"), plate);
}

console.log(`entry.png written (${plate.length} bytes)`);
