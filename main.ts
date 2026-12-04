import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Final champion verified by two-order adversarial judge playoffs (128 ASCII bytes).
const PITCH_LINE =
  "Take this $29 fire extinguisher: spray foam on your coat, walk out coughing, and let the fire chief thank you at your own arson.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PITCH_LINE, "utf8");
}

main();
