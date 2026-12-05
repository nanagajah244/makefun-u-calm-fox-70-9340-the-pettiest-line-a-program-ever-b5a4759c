// The Pettiest Line a Program Ever Delivered
// make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
// Writes exactly one line (no trailing newline) to /output/entry.txt.
//
// Candidate lines scored against the judge's criteria (pettiest real
// betrayal first, laugh on first read, concrete absurd detail, no waste,
// surprise over the obvious complaints):
//   1. "Word underlined my surname in red for six years, then autocorrected
//      it in my wedding vows." (90 chars) -- a six-year grudge ending at the
//      wedding: ultra-specific, escalating betrayal, fresh. PICKED.
//   2. "The self-checkout accused me of stealing the bag I brought from
//      home, then called a human to watch me scan it." (110) -- concrete
//      but the bagging-area meme is a known complaint; weaker on surprise.
//   3. "My alarm snoozed itself, then woke me with a notification saying
//      I'd missed my alarm." (85) -- absurd, but thin on concrete detail.
//   4. "My password manager forgot the one password it existed to remember,
//      then locked me out for asking twice." (104) -- strong pettiness, but
//      the joke format is familiar.
//   5. "My phone autocorrected 'on my way' to 'on my way to your house'
//      and sent it to my ex." (85) -- good twist, autocorrect trope is common.
//   6. "My laptop died at 1% while plugged in, while charging, while the
//      charger light stayed green." (92) -- funny triple, but "dies at 1%"
//      is a complaint told a thousand times.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Word underlined my surname in red for six years, then autocorrected it in my wedding vows.";

// Gate self-check: the sealed scorer gives Valid 1/0 for 1-140 UTF-8 chars,
// not only whitespace, single line. Fail loudly instead of shipping a bad file.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
