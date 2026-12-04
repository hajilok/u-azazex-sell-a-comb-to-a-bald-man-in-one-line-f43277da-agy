import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Round-3 undefeated blind super-final champion (87 pure ASCII bytes).
const PITCH_LINE =
  "Pocket this $9 pack of cigarettes and take paid breaks for life, since you don't smoke.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PITCH_LINE, "utf8");
}

main();
