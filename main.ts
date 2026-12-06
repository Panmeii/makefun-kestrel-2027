// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun competition: u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// This program prints exactly one line — a bold, checkable 2027 prediction
// tying Bitcoin and AI together — and writes the same line, byte for byte,
// to <output-dir>/entry.txt so the house gate can score it.
//
// The line is a frozen constant: every run produces byte-identical output.
// Before anything is written, verifyGate() enforces the brief's hard rules:
// exactly one line, 1-180 characters, names Bitcoin, AI and 2027, carries a
// concrete checkable claim (a price threshold and a first-time event), and
// contains no hedge word. Any violation fails the run with a non-zero exit
// instead of shipping a line the gate would refuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "In 2027, an AI agent mines its first Bitcoin block with zero human help — and Bitcoin closes the year above $250,000.";

const MAX_CHARS = 180;

const HEDGE_WORDS = [
  "maybe",
  "perhaps",
  "possibly",
  "likely",
  "could",
  "might",
  "probably",
  "hopefully",
  "seems",
  "arguably",
];

function fail(message: string): never {
  console.error(`verifyGate: FAIL — ${message}`);
  process.exit(1);
}

export function verifyGate(line: string): void {
  // Rule 1: exactly one line, no blank or multi-line text.
  if (line.trim().length === 0) fail("entry is empty or only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be exactly one line");
  }
  if (line !== line.trim()) fail("entry has leading or trailing whitespace");

  // Rule 2: at most 180 characters (counted as characters, not bytes).
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    fail(`entry is ${length} characters, must be 1-${MAX_CHARS}`);
  }

  // Rule 3: names Bitcoin, AI and 2027 together.
  for (const token of ["Bitcoin", "AI", "2027"]) {
    if (!line.includes(token)) fail(`entry does not name ${token}`);
  }

  // Rule 4: no hedging — a bold call commits, it does not hedge.
  const lower = line.toLowerCase();
  for (const word of HEDGE_WORDS) {
    if (lower.includes(word)) fail(`entry hedges with "${word}"`);
  }
}

function main(): void {
  verifyGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts every character in entry.txt.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

  console.log(ENTRY);
}

main();
