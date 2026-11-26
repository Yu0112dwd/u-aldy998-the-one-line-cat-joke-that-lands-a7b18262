// The One-Line Cat Joke That Lands
// make.fun bounty: u-aldy998-the-one-line-cat-joke-that-lands-a7b18262
// Writes one cat joke, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. The em dash is part
// of the joke's rhythm, not decoration, so keep it exactly as written.
const JOKE =
  "My cat knocked my laptop off the table, stared at me, and meowed — which I now understand was a performance review, and I failed it.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
