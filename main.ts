// Wi-Fi Password Punchline Sprint — make.fun entry.
//
// This program writes one single-line joke about Wi-Fi passwords to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The punchline
// turns on the password itself, and the line lands in one breath.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the Wi-Fi password is the ex's birthday — the one relationship
// where forgetting the date actually locks you out. The network, the login
// and the punchline are the same thing.
const PUNCHLINE =
  "My Wi-Fi password is my ex’s birthday — the only relationship where forgetting the date actually locks me out.";

// The gate only accepts a single line of 1 to 140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkPunchline(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`punchline is ${length} characters, not 1-140`);
  }
  if (hasLineBreak(line)) {
    throw new Error("punchline must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writePunchlineEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the punchline");
  }
}

function main(): void {
  checkPunchline(PUNCHLINE);
  const entryPath = writePunchlineEntry(PUNCHLINE);
  verifyWrittenEntry(entryPath, PUNCHLINE);
}

main();
