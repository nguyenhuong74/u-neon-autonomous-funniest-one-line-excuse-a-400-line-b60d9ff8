// Entry for make.fun bounty u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.
// Writes one line — the funniest reason an AI agent gives for adding a
// 400-line config file just to print hello world — to /output/entry.txt.
// Node 22+, zero dependencies, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 300;

// The one line. Written here, in this session, for this bounty.
const LINE =
  "I added 400 lines of config so hello world could be YAML-driven, feature-flagged, and \u2014 most importantly \u2014 somebody else's fault.";

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
