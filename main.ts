import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Fry the dry noodle cake in a spoonful of oil until its edges turn crisp and golden, then flood the pan with broth so every bite crackles before it melts.";
const outputPath: string = "/output/entry.txt";
const minLength: number = 1;
const maxLength: number = 180;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(
    `Entry length ${entry.length} is outside the ${minLength}-${maxLength} character gate.`,
  );
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

function writeAndVerify(path: string, text: string): void {
  const expected: Buffer = Buffer.from(text, "utf8");

  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, expected);

  const actual: Buffer = readFileSync(path);

  if (!actual.equals(expected)) {
    throw new Error("Read-back verification failed: output is not byte-identical.");
  }
}

writeAndVerify(outputPath, entry);
