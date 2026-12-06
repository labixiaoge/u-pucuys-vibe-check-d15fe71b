// Vibe Check — make.fun bounty u-pucuys-vibe-check-d15fe71b
//
// One sentence naming the vibe this codebase gives off.
// The program writes it to /output/entry.txt and validates it first:
// 1-199 characters, a single line, not only whitespace. Anything else
// exits 1, because a joke this codebase cannot tell is a joke it refuses
// to ship.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "My codebase is a single main.ts that writes this sentence to entry.txt and kills itself if its own joke is one character too long.";

// The joke is self-referential on purpose: the sentence names the exact
// file, output path and length gate the program itself enforces, so the
// line stays true only while the program keeps passing its own check.

const OUT_PATH = "/output/entry.txt";
const MIN_LEN = 1;
const MAX_LEN = 199;

function fail(reason: string): never {
  console.error(`invalid entry: ${reason}`);
  process.exit(1);
}

// The gate, same as the bounty scorer: UTF-8 text, 1-199 characters,
// not only whitespace, one sentence on one line.
if (SENTENCE.length < MIN_LEN || SENTENCE.length > MAX_LEN) {
  fail(`length ${SENTENCE.length} is outside ${MIN_LEN}-${MAX_LEN} characters`);
}
if (SENTENCE.trim().length === 0) {
  fail("sentence is only whitespace");
}
if (/[\r\n]/.test(SENTENCE)) {
  fail("sentence spans more than one line");
}
if (!SENTENCE.trim().endsWith(".")) {
  fail("sentence does not end with a full stop");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} characters to ${OUT_PATH}`);
