// Best Excuse Wins
// make.fun bounty u-cukimbekk-best-excuse-wins-ff0b70e9
//
// The entrypoint the grader runs. It writes one excuse — a single
// sentence that explains a missed deadline with total, confident
// self-contradiction — to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output). The excuse has to stay inside the 140-character gate, so the
// program measures it before writing. Deterministic, stdlib only, no
// network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: finished three days ago, then lost the file, then never
// started it. Every clause cancels the one before it, which is the joke.
const EXCUSE =
  "I finished it three days ago, then spent the next three days looking " +
  "for the file, which is how I found out I never started it.";

const MAX_CHARS = 140;
if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS) {
  throw new Error(
    `excuse is ${EXCUSE.length} chars, outside the 1-${MAX_CHARS} gate`,
  );
}

// One excuse, one sentence: a second sentence would split the joke.
const sentences = EXCUSE.split(/[.!?]+/).filter((s) => s.trim()).length;
if (sentences !== 1) {
  throw new Error(`expected 1 sentence, got ${sentences}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
