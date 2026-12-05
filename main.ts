// What Your Rice Cooker Has Been Waiting to Say — entry for make.fun bounty
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// Writes a single original line (1 to 140 characters), in the voice of a
// rice cooker that has watched its person for years, to
// $MAKEFUN_OUTPUT_DIR/entry.txt, deterministically.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You lost my measuring cup years ago, guess the water every night, blame me for the mush — then quietly go back for thirds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
