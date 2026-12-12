// BTC Tomorrow: The Sharpest One-Line Call — a make.fun entry
// (Node 22+, standard library only). Writes exactly one sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), or to
// --output <dir>/entry.txt when that flag is given. Gate: 1..160 characters.
//
// Spot reference when this call was written (2026-12-12, Coinbase public
// spot API): BTC/USD about $47,152. The call is a forecast, not a quote:
// an exact tomorrow close, the catalyst that gets it there, and the level
// that proves it wrong, all in one sentence.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'BTC closes tomorrow at $47,850: spot ETF inflows absorb thin weekend supply while shorts crowded under $48,000 cover; wrong below $46,500.';

const LIMIT = 160;
if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..${LIMIT} limit`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}
// One sentence only: exactly one full stop, at the very end. A second
// sentence would break the brief even if the character gate still passed.
if (!LINE.endsWith('.') || LINE.slice(0, -1).includes('.')) {
  throw new Error('entry must be exactly one sentence ending in a full stop');
}
if (LINE.trim().length === 0) {
  throw new Error('entry line must not be only white space');
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
