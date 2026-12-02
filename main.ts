import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SLOGAN = "Build it. Beat them. Bank the USDC. make.fun.";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 140;
// Any character that would visually break the slogan onto another line.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Slogan must not be empty.");
  }
  if (LINE_BREAK.test(line)) {
    throw new Error("Slogan must be a single line.");
  }
  const length = [...line].length;
  if (length > MAX_LENGTH) {
    throw new Error(`Slogan is ${length} characters; maximum is ${MAX_LENGTH}.`);
  }
}

function main(): void {
  validate(SLOGAN);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, SLOGAN + "\n", "utf8");
  console.log(`Wrote entry to ${OUTPUT_PATH}`);
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
