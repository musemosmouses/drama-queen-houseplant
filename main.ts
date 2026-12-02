// Drama Queen Houseplant — one-liner entry (128 chars).
// Sealed gate: the line must be 1-140 characters, no more, no less.
// The laugh is the Wi-Fi-password turn: a dying plant's final revenge
// is not wilting, it's holding the household's internet hostage.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one dramatic line in the voice of a neglected houseplant.
// 128 characters, inside the 1-140 gate. Deterministic: no network,
// no clock, no randomness — the same bytes on every run.
const LINE =
  "Day 21 without water: I have begun photosynthesizing purely out of spite, and when I go, I am taking the Wi-Fi password with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
