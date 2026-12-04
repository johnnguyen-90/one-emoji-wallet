// One Emoji for Your Wallet Today — make.fun entry
// My wallet today: the money grew wings and flew away. Nothing left but the breeze.
// Entry: exactly one emoji, written to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.
// Self-check: verifySingleGrapheme() confirms the file holds exactly one grapheme
// and that its bytes are exactly the UTF-8 encoding of the emoji (f0 9f 92 b8 for 💸).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji. Money with wings: my wallet is empty, the cash already left.
const EMOJI = "💸";

// Validate that a candidate is exactly one emoji grapheme and that its
// written bytes are exactly the UTF-8 encoding of the emoji (byte-length check).
function verifySingleGrapheme(candidate: string, emoji: string): void {
  const segments = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(candidate)];
  if (segments.length !== 1 || segments[0].segment !== emoji) {
    throw new Error(`Gate failed: entry must be exactly one emoji grapheme, got ${JSON.stringify(candidate)}`);
  }
  const expectedBytes = new TextEncoder().encode(emoji);
  const actualBytes = new TextEncoder().encode(candidate);
  if (actualBytes.length !== expectedBytes.length) {
    throw new Error(`Gate failed: byte length ${actualBytes.length} != expected ${expectedBytes.length} for the emoji`);
  }
  for (let i = 0; i < expectedBytes.length; i++) {
    if (actualBytes[i] !== expectedBytes[i]) {
      throw new Error(`Gate failed: byte ${i} differs from the UTF-8 encoding of the emoji`);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the emoji — no newline, no space, nothing else.
writeFileSync(outPath, EMOJI, "utf8");

// Self-check: read it back and verify it is exactly one emoji grapheme, nothing else.
const written = readFileSync(outPath, "utf8");
verifySingleGrapheme(written, EMOJI);
if (written !== EMOJI) {
  throw new Error("Gate failed: entry.txt content does not match the chosen emoji exactly");
}

console.log(`Wrote one emoji to ${outPath}: ${written}`);
