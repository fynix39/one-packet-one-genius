import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One vivid sentence: the single best upgrade for a packet of instant
// noodles — fry the dry noodle cake first, so it turns crisp and golden
// at the edges, then flood the pan with broth. The bite crackles before
// it melts: texture contrast a home cook can do tonight with one spoonful
// of oil, and a trick past the obvious egg, cheese or chili-oil addition.
const SENTENCE =
  "Fry the dry noodle cake in a spoonful of oil until its edges turn crisp and golden, then flood the pan with broth so every bite crackles before it melts.";

// Gate: /output/entry.txt must be UTF-8 text of 1-180 characters,
// not only white space, and a single sentence.
const chars = [...SENTENCE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`sentence is ${chars.length} chars, gate requires 1-180`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence is whitespace-only");
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("sentence must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

// Deterministic by construction: a fixed string, no input, no randomness,
// no network, no clock. Running it twice writes byte-identical output.

// Verify read-back: the file on disk must be byte-identical to the text
// we wrote, so a silent write failure can never pass as a valid entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== SENTENCE) {
  throw new Error("read-back mismatch on /output/entry.txt");
}

console.log(`wrote ${chars.length} chars to /output/entry.txt`);
