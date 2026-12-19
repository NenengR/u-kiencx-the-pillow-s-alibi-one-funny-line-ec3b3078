import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Revision: sharper alibi, the pillow pleads innocent with a hostage joke.
const line = 'Your Honor, I never made him late; I merely held his head hostage until the dream aired its season finale.';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
