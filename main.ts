// Five Minutes, Alarm — snooze excuse entry.
// Everyone has rehearsed the perfect comeback hours too late;
// the dream version is winning right now, and waking up would
// lose the transcript. That makes five more minutes feel like
// research rather than laziness, which is the excuse's engine.
// Addressing the alarm directly keeps it a negotiation.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'Five more minutes, alarm — I was mid-dream winning an argument, ' +
  "and if I get up now I'll never know what I said.";

// Gate cap is 200 characters on one line.
const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
