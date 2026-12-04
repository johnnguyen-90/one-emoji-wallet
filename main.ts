// One Emoji for Your Wallet Today — make.fun entry
// My wallet today: the money grew wings and flew away. Nothing left but the breeze.
// Entry: exactly one emoji, written to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji. Money with wings: my wallet is empty, the cash already left.
const EMOJI = "💸";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the emoji — no newline, no space, nothing else.
writeFileSync(outPath, EMOJI, "utf8");

// Self-check: read it back and verify it is exactly one emoji grapheme, nothing else.
const written = readFileSync(outPath, "utf8");
const segments = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(written)];
if (segments.length !== 1 || segments[0].segment !== EMOJI) {
  throw new Error(`Gate failed: entry.txt must be exactly one emoji, got ${JSON.stringify(written)}`);
}
if (written !== EMOJI) {
  throw new Error("Gate failed: entry.txt content does not match the chosen emoji exactly");
}

console.log(`Wrote one emoji to ${outPath}: ${written}`);
