// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes the compact, repeatable formula (hook template, caption
// system, retention beat map, tool chain) applied beat by beat to the
// example Short "I Let My AI Farm a Testnet While I Slept" to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no clock, no randomness — the same
// bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "HOOK 0-2s: 06:00 alarm+'My AI earned while I slept.' Loop: how much? " +
  "CAPS: word-by-word bold yellow $/nums, low. " +
  "BEATS: 0-6 balance+; 6-15 02:00/03:30/05:00 1 line ea; 15-22 failure; " +
  "22-28 balance; 28-30 next Q. " +
  "TOOLS: CapCut, ElevenLabs, 9:16. " +
  "SERIES: same hook+caps, loop on.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate seals /output/entry.txt at 1–280 UTF-8 characters; refuse
// to write anything outside it rather than submit an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 280 || FORMULA.trim().length === 0) {
  throw new Error(`formula is ${FORMULA.length} chars, outside the 1-280 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
