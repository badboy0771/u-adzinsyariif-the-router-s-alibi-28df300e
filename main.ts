// The Router's Alibi — main.ts
//
// Writes exactly one comedic line, spoken in the voice of a WiFi router,
// to /output/entry.txt. The line is the router's excuse for dropping the
// connection at the worst possible moment: the boss asking "are you there?"
// on a Zoom call. The turn is that the router confesses it was not there
// either — forty meetings about the same spreadsheet broke it first.
//
// The program is deterministic: the same line is written on every run.
// It validates the entry against the competition gate before writing:
//   - 1 to 140 characters (counted as Unicode code points)
//   - not only whitespace
//   - exactly one line, with no trailing newline
// Any violation fails loudly instead of writing a bad entry. After the
// write it reads the file back and re-checks the bytes, so a truncated
// or re-encoded write is caught here, not by the grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped the call the moment your boss asked 'are you there?' — because after forty meetings about the same spreadsheet, neither was I.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The entry must survive a UTF-8 round trip unchanged.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Read back and verify: the file must hold exactly the entry, byte
  // for byte, with no trailing newline added by the write.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs");
  }
}

main();
