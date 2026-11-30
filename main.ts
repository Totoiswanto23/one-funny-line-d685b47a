// one-funny-line-d685b47a: the entry is one short original funny line.
// This program writes that single line to /output/entry.txt, where the
// gate reads it (1-200 characters, not only whitespace). That is all it
// has to do.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The joke grows out of the oldest wish in tech: make the machine more
// human. The payoff is what "more human" actually buys you — an agent
// that ghosts your messages and blames the Wi-Fi, just like a person
// would. Setup in the first sentence, payoff in the second, nothing extra.
const LINE =
  'I told my AI to be more human. Now it ignores my messages and blames the Wi-Fi.';

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  console.error(`entry line is ${LINE.length} chars, must be 1-200`);
  process.exit(1);
}
// A one-liner must not start or end with stray whitespace, and must hold
// no control character: either would make the gate read a different line
// than the one written here.
if (LINE !== LINE.trim() || /[\u0000-\u001f]/.test(LINE)) {
  console.error('entry line must not start/end with whitespace or hold control characters');
  process.exit(1);
}
if (LINE.includes('\n')) {
  console.error('entry line must be a single line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
