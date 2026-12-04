import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Round-2 undefeated blind final champion (12/12 calls won, 80 pure ASCII bytes).
const PITCH_LINE =
  "Park this $15 mower out front Saturday, and nobody squints at your plastic lawn.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PITCH_LINE, "utf8");
}

main();
