// One Line Only: Your Cat's Honest Review of You
// Writes a single 104-character review line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Food service slow, doors always closed, laptop stolen as my bed. 3am zoomies: non-negotiable. Two stars.";

const DESTINATION = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

type GateFailure = { reason: string };

function checkGate(candidate: string): GateFailure | null {
  const chars = [...candidate].length;
  if (chars < MIN_CHARS) return { reason: "line is empty" };
  if (chars > MAX_CHARS) return { reason: `line is ${chars} chars, over the 120 limit` };
  if (candidate.replace(/\s/g, "").length === 0) {
    return { reason: "line is only whitespace" };
  }
  return null;
}

const failure = checkGate(REVIEW);
if (failure) {
  console.error(`Gate check failed: ${failure.reason}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(DESTINATION, REVIEW, { encoding: "utf8" });

const count = [...REVIEW].length;
console.log(`Entry written (${count} characters) -> ${DESTINATION}`);
