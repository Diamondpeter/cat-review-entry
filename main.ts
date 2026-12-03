// One-Star Review, Written by the Cat
// Entry program for make.fun bounty
// u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
//
// Writes one short one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt.
//
// The review: 122 characters, 24 words, inside the 1-130 character gate.
// Grievance: the cat's lap has been replaced by a laptop, and the cat's
// meeting contributions keep getting called sabotage. The punchline flips
// the accusation back onto the owner: sitting on the laptop is management.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's verdict, exactly as submitted. One line, no trailing newline:
// the gate counts every character, so the file holds the review and nothing
// else.
const REVIEW =
  "One star. He works from home now, so I sit on his laptop during every meeting. He calls it sabotage. I call it management.";

// The grader hands the entry its output directory as /output. Honour an
// explicit override when one is given, so the program is still runnable
// by hand for a local check.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// The gate: the sealed scorer only accepts 1-130 characters of UTF-8
// text. Check that here so a bad review can never be written by mistake.
if (REVIEW.length < 1 || REVIEW.length > 130) {
  throw new Error(
    `Review is ${REVIEW.length} characters; the gate allows 1-130.`,
  );
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only white space.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, REVIEW, "utf8");

console.log(`Wrote ${REVIEW.length} characters to ${outputFile}`);
