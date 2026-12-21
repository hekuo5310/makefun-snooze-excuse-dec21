// Five Minutes, Alarm — entry for u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Draft notes: the line is built to land in one read, with the
// specific detail doing the work instead of a generic setup.
// The cap check below mirrors the bounty gate so a local run
// fails loudly rather than handing in an over-long entry.
const entry = "Five more minutes, alarm — I was mid-dream winning an argument, and if I get up now I'll never know what I said.";

const cap = 200;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
