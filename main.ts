// The One-Sentence Office Joke-Off — office-joke-off-3 (re-entry candidate)
// slug: u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes one original office-life joke, exactly one sentence, under 200
// characters, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies, no network, deterministic (fixed string only).
//
// CHAMPION (86 chars, 14 words, 1 sentence, 86 bytes, no trailing newline):
//   My handover document was so thorough that my replacement quit before
//   reading page two.
// RUNNER-UP (93 chars, 20 words, 1 sentence):
//   I swiped my badge at six and the door said goodbye in a tone warmer
//   than my manager ever has.
//
// TOURNAMENT (20 candidates, judged in the judge brief's own order:
// office anchor -> surprising turn -> originality -> clarity -> tightness.
// Char/word/sentence counts measured by script, never by eye. Full pool in
// work-dir candidates.txt; one banned angle (#13 printer) entered the pool and
// was cut in Round 1; the other banned angles never entered the pool:
// reply-all (own v2), raise/standing-desk, plants, out-of-office, thermostat,
// open-door policy, trust falls, printer, "could've been an email", Monday
// stand-up, performance reviews, motivational posters, hot-desking, automation,
// per-my-last-email.)
//
// Round 0 — pool: 20 lines drafted from unclaimed angles (fridge lunch,
// badge photo, microwave, taxi receipt, meeting-room cable, elevator, chair,
// coffee, leave approval, loud typing, password, fire drill, printer,
// quarterly goals, handover, badge at six, emergency chocolate, meeting
// notes, team building, Wi-Fi password).
// Round 1 — criterion 1 (office anchor) + banned-angle screen:
//   CUT #13 (printer angle: banned outright).
//   CUT #14 (quarterly goals: weakest office anchor, premise is generic).
//   18 remain.
// Round 2 — criterion 2 (surprising turn / genuine laugh):
//   CUT #6 elevator eye contact (observation, no turn).
//   CUT #12 fire drill timesheet (mild, predictable).
//   CUT #19 team building (flat wordplay on its own setup word).
//   CUT #17 emergency chocolate (thin turn, cute not funny).
//   CUT #4 taxi receipt (mild turn, bonding over a late meeting).
//   13 remain: 1, 2, 3, 5, 7, 8, 9, 10, 11, 15, 16, 18, 20.
// Round 3 — criterion 3 (originality):
//   CUT #11 password capital-letter (stock password joke).
//   CUT #3 microwave beep (trope premise; turn is a label, not a surprise).
//   CUT #8 weak coffee (stock premise; "picture of hot water" cannot save it).
//   CUT #9 leave approval ("cover story" twist is unclear on one read).
//   9 remain: 1, 2, 5, 7, 10, 15, 16, 18, 20.
// Round 4 — criteria 4+5 (clarity, tightness):
//   CUT #5 meeting-room cable (longest setup, weakest punchline density).
//   CUT #20 Wi-Fi password (turn mildly surprising, logic strained).
//   CUT #2 badge photo (good, but loses the badge duel to #16's warmer twist).
//   CUT #18 meeting notes (clever but meta; turn lands softer than #1/#15).
//   CUT #7 chair squeak (good image, but "sigh dramatically" is one beat short
//   of the finalists' escalation).
//   4 remain: 1, 10, 15, 16.
// Semifinal — #1 fridge lunch (133 chars, "meeting notes" label is a strong
//   turn, ending "three weeks" slightly flat) vs #10 loud typing (82 chars,
//   headphones filing a complaint is a sharp image) vs #15 handover (86 chars,
//   replacement quitting before page two is a dark escalation) vs #16 badge
//   at six (93 chars, door warmer than the manager is warm and relatable).
//   #1 and #10 fall: #1's ending trails off, #10's twist is cute rather than
//   a genuine laugh.
// Final — #15 vs #16. Criterion 2 decides: #15's turn escalates further
//   (quit before page two) and is more surprising than #16's gentle
//   personification; #15 is also tighter (86 vs 93 chars). CHAMPION: #15.
//   Runner-up: #16.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const JOKE =
  "My handover document was so thorough that my replacement quit before reading page two.";

// House gate, mirrored exactly: UTF-8 text, 1-199 characters, not only
// whitespace. Plus the task's own shape rules: exactly one sentence, one line.
// Extra guard (revision 2): the file must also be at most 199 UTF-8 bytes,
// so a non-ASCII edit can never slip past the character check by hiding
// behind multi-byte code points; for this all-ASCII joke bytes == chars.
export function isValidEntry(text: string): boolean {
  if (text.length < 1 || text.length > 199) return false;
  if (Buffer.byteLength(text, "utf8") > 199) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Exactly one sentence: one terminal period, at the end, no other
  // sentence-ending punctuation.
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) return false;
  if (/[!?]/.test(text)) return false;
  return true;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!isValidEntry(JOKE)) {
    throw new Error("champion joke failed the house gate self-check");
  }
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the joke, byte for byte.
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
