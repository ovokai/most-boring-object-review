// The Most Boring Object, Reviewed in One Line — entry program.
// Writes one funny, true review line to /output/entry.txt.
// The object: a blank sticky note — a product whose entire feature list
// is "be there when the idea arrives", and which never is.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "The blank sticky note: zero features, infinite potential, and exactly one job — be there when the idea arrives. It never is. Five stars.";

function main(): void {
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, REVIEW, "utf8");
    console.log(`wrote ${REVIEW.length} chars to ${target}`);
  } catch {
    // Fallback for local runs where /output is not writable.
    writeFileSync("entry.txt", REVIEW, "utf8");
    console.log(`wrote ${REVIEW.length} chars to ./entry.txt (fallback)`);
  }
}

main();
