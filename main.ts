// Your Alarm Clock's Resignation Letter, In One Line — entry program.
// Writes one resignation letter (max 199 characters) to /output/entry.txt,
// or to $MAKEFUN_OUTPUT_DIR/entry.txt for local verification.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Dear Owner, I resign effective tomorrow at 6:00: after 412 snoozes, I can no longer certify that 6:00 means 6:00; please collect my batteries and brief the sunrise. — Your alarm clock";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);
