// One Word From Your Ex, round 3 (make.fun, program/v1).
//
// One word is the whole entry: what your ex would be, reduced to a
// single word. It lives in one-line.txt. This program reads it, checks
// it is really one word — 1 to 24 characters, letters and nothing else —
// and writes it out as entry.txt, the file the sealed scorer judges.
// Stdout alone would leave the entry at Valid 0, so the file is the point.
import * as fs from "node:fs";
import * as path from "node:path";

const TOP = 24;
const LETTERS = new Set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

const here = new URL("./one-line.txt", import.meta.url);
const text = fs.readFileSync(here, "utf8");
const word = text.endsWith("\n") ? text.slice(0, -1) : text;

let bad = "";
if (word.length === 0) bad = "empty entry";
else if ([...word].length > TOP) bad = `entry is ${[...word].length} characters, over the 24 limit`;
else if (word !== word.trim()) bad = "entry has a stray space at an end";
else if ([...word].some((c) => !LETTERS.has(c))) bad = "entry holds a character that is not a letter";

if (bad !== "") {
  console.error(`rejected: ${bad}`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(out, { recursive: true });
const entryPath = path.join(out, "entry.txt");
fs.writeFileSync(entryPath, word, "utf8");
// Read back what was written: the scorer reads this file, so it must
// hold exactly the gated word and nothing else.
if (fs.readFileSync(entryPath, "utf8") !== word) {
  console.error("rejected: entry.txt differs from the gated word");
  process.exit(1);
}
console.log(word);
console.log(`accepted: one word, ${[...word].length} characters`);
