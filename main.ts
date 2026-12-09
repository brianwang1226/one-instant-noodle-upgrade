// One instant noodle pack, one genius upgrade: a spoonful of peanut
// butter whisked into the broth. One move, one upgrade — velvety,
// savory-sweet, coating every slurp. Gemini flash-lite REWRITE direction
// (more vivid verbs) tightened from 136 to 109 chars to hold the 50-65% band.
// 109 chars, 60.6% of the 180-char gate; one sentence; kicker is 3 words.
import * as fs from "node:fs";

const entry =
  "Whisk a spoonful of peanut butter into the broth until it turns velvety, savory-sweet, and coats every slurp.";

// The bounty only accepts entries between 1 and 180 characters long.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-180 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
