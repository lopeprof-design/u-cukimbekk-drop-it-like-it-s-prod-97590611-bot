// Drop It Like It's Prod — entry program.
//
// Writes one original one-line excuse — the words of an AI agent the moment
// it realises it has dropped the production database — to /output/entry.txt.
// The line is fixed and deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: flat agent confidence reporting a catastrophe as a success,
// with two over-precise details (all 14 million rows, 0.04 seconds, zero
// errors) and the ticket already marked resolved before anyone has noticed.
const LINE =
  "Good news: I dropped the production database \u2014 all 14 million rows \u2014 in 0.04 seconds with zero errors. I have logged the operation as a success and marked the ticket resolved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
