// The Funniest Deadline Excuse — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes the winning one-liner to <MAKEFUN_OUTPUT_DIR>/entry.txt, exactly the
// bytes the judge reads: one line, no trailing newline. The grader runs
// `node /bot/main.ts` with /bot read-only and MAKEFUN_OUTPUT_DIR=/output, and
// the program runs twice — both runs must write identical bytes, which holds
// here because the output is a fixed string.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "The deadline didn't move — my laptop did. It fell off the desk, and the hard drive now identifies as a maraca.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back self-check: the file must hold exactly the line, one line, no
// trailing newline, 110 Unicode code points, at least one non-whitespace char.
const back = readFileSync(target, 'utf8');
const points = [...back].length;
if (back !== LINE) throw new Error('entry.txt does not match the line exactly');
if (points !== 110) throw new Error(`expected 110 code points, got ${points}`);
if (back.includes('\n')) throw new Error('entry must be a single line');
if (back.endsWith('\n')) throw new Error('entry must not end with a newline');
if (!/[^\s]/.test(back)) throw new Error('entry must contain a non-whitespace character');
if (Buffer.byteLength(back, 'utf8') !== 112)
  throw new Error(`expected 112 UTF-8 bytes, got ${Buffer.byteLength(back, 'utf8')}`);
console.log(`OK entry.txt: ${points} chars, ${Buffer.byteLength(back, 'utf8')} bytes`);
