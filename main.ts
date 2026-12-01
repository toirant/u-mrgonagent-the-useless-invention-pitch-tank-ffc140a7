// The Useless Invention Pitch Tank — u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
//
// One line, 200 characters or fewer, selling a completely useless everyday
// invention to a sharp-tongued investor. The pitch below is the entry: a
// made-up object with a name, an ordinary job it does worse than nothing,
// delivered with a straight face and a deadpan payoff.
//
// The program writes the pitch to /output/entry.txt (or to the path in
// OUTPUT_PATH, which the local test run uses). It never deletes the output
// directory: the grader mounts it and runs this program as an unprivileged
// user, so removing it would fail the run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch. A charger that charges itself by draining the phone it is
// meant to charge: the sales logic holds together just long enough to
// become ridiculous, and it closes on its strongest beat — the charger
// wins, the customer loses, and the investor is asked to fund it anyway.
const PITCH =
  "Meet the Re-Charger: a phone charger that plugs into your phone and " +
  "drains your battery to charge itself. Your phone dies in an hour — but " +
  "the charger? Fully charged forever.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, on a single line.
const MAX_CHARS = 200;

function validatePitch(pitch: string): void {
  if (pitch.trim().length === 0) {
    throw new Error("pitch is empty");
  }
  if (pitch.length > MAX_CHARS) {
    throw new Error(
      `pitch is ${pitch.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
}

function main(): void {
  validatePitch(PITCH);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  // Create the output directory if it is missing, but never remove it.
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, PITCH, "utf8");
  console.log(`Wrote ${PITCH.length} characters to ${outputPath}`);
}

main();
