import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny line on any topic, picked from 18 candidates by a
// pairwise knockout scored on the bounty's judge brief (the laugh first,
// then the turn, the tightness, the freshness and the clarity). The
// self-checkout's "unexpected item" turns into the most honest performance
// review: a daily scene everyone has lived, flipped in one clause.
// Runner-up, beaten in the final on the brief's first criterion (the IKEA
// manual's smiling man is a wry observation; the performance review is a
// snort): "The IKEA manual has no words, only pictures of a man smiling,
// which is the least believable part."
const LINE =
  "The self-checkout called me an unexpected item, which is the most honest performance review I have ever received.";

// Gate self-check, mirroring the house gate (resolution.criteria -> Gate):
// the file must be UTF-8 text of 1-200 characters, a single line, a single
// sentence, not only white space. 200 is the house gate's published cap, not
// a self-imposed ceiling by analogy with office-joke; the entry sits well
// inside it. (R4 correction: R2 called it a self-imposed ceiling; R3-3
// single-sentence check added below.)
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, got ${sentences.length}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
