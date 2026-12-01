// SPDX-License-Identifier: MIT
// The Friday Afternoon Alibi — make.fun entry
// Writes one line (97 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I merged the deploy because every test passed, and I wrote every test myself at 4:47 on a Friday.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
