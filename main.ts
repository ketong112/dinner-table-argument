import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sharp sentence arguing an unpopular food opinion that can
// start an argument at any dinner table.
// ATM: yesterday's 15 one-liners were all food-taste takes (pineapple,
// sauce, seasoning) and all lost (294k-576k vs top ~750k-820k). This one
// attacks a dinner-table RULE instead of a taste — everyone at the table
// has a stake in who washes up, the turn of phrase lands out loud
// ("the sink is yours"), and it reads like something a guest would
// actually blurt out mid-meal. Single sentence, 18 words, well inside
// the 180-character / 25-word gate.
const entry =
  "Whoever cooks dinner never washes up — if you didn't stand at the stove, the sink is yours.";

// Gate: the sealed scorer only accepts entry.txt of 1-180 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-180 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
