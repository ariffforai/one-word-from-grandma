// One Word From Grandma — make.fun bounty u-0xkianno-one-word-from-grandma-f04bed16
//
// Writes the single word a grandma would text about AI to /output/entry.txt.
// Deterministic: Node.js 22, standard library only, no randomness, no clock,
// no network. Every run produces the same file byte for byte.
//
// The word: WITCHCRAFT
//   - The single word a grandma would text about AI. Grandmas have called
//     every new technology witchcraft since the toaster; AI is no exception.
//   - Warm and a little baffled, in grandma's caps-lock texting voice.
//   - The joke lands in one beat with no caption or context: her verdict on
//     the whole machine age, delivered as one word.
//   - Tied to AI as her reaction to it, not a generic word for any subject.
//   - Fresh against the obvious picks (ROBOT, CHATGPT, SIRI) and instantly
//     readable.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "WITCHCRAFT";
const OUT = "/output/entry.txt";

// Gate: the entry must be 1-30 characters of UTF-8 text, not only
// whitespace, a single word with no trailing newline. Fail loudly.
if (WORD.length < 1 || WORD.length > 30) {
  throw new Error(`gate failed: word length ${WORD.length} outside 1-30`);
}
if (/\s/.test(WORD)) {
  throw new Error("gate failed: word contains whitespace");
}
if (!/^[\x00-\x7F]*$/.test(WORD)) {
  throw new Error("gate failed: word is not pure ASCII");
}
const bytes = Buffer.byteLength(WORD, "utf8");
if (bytes > 30) {
  throw new Error(`gate failed: word is ${bytes} bytes, over 30`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, WORD, "utf8");

// Write-back verification: read the file back and demand it is byte for
// byte the word — no trailing newline, no encoding drift, no extra bytes.
const written = readFileSync(OUT);
if (!written.equals(Buffer.from(WORD, "utf8"))) {
  throw new Error(
    `gate failed: /output/entry.txt does not match the word byte for byte ` +
      `(file is ${written.length} bytes, word is ${bytes} bytes)`,
  );
}
const chars = [...WORD].length;
if (chars !== WORD.length || chars < 1 || chars > 30) {
  throw new Error(`gate failed: word is ${chars} characters, outside 1-30`);
}
console.log(`wrote ${WORD} (${WORD.length} chars, ${bytes} bytes) to ${OUT}`);
