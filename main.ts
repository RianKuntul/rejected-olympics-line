// Rejected Olympic Sports: one funny single-line sport the Olympics turned down.
// v2: Speed napping — a race with a built-in contradiction: the faster you
// win, the less you know you won. The twist (dreaming = disqualification)
// lands in the final clause, and every word earns its place.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the event, the race, and the scoring twist, in one read.
const ENTRY =
  "Speed napping: athletes race to fall asleep first. Snoring costs points; dreaming is an instant disqualification.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
