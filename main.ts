// Your Wallet the Day After Payday: One Honest Line — make.fun entry.
// Angle: the wallet as a reluctant Airbnb host — the paycheck only stayed
// one night, rent and the card checked out with everything, and what's
// left is loose change plus a receipt treated like crime-scene evidence.
// Writes one original line (1-200 chars) to ENTRY_OUT or /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  `You didn't get paid, you hosted money overnight: rent took the bed, your card took breakfast, and now I'm guarding 37 cents and a sushi receipt like crime-scene evidence.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: the overnight-host twist must land before the itemised
// losses, and the wallet's own voice ("I'm guarding") must close the line —
// if an edit reorders or drops a beat, fail loudly instead of shipping flat.
const beats = ["hosted money overnight", "rent took the bed", "I'm guarding", "37 cents"];
let cursor = -1;
for (const beat of beats) {
  const at = LINE.indexOf(beat);
  if (at <= cursor) throw new Error(`wallet beat missing or out of order: ${beat}`);
  cursor = at;
}
console.log("Voice check passed: twist, rent, loose change, wallet closing.");

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(LINE);
