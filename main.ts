// Indonesia in One Line — entry program.
//
// Writes a single 187-character line promoting Indonesia to
// /output/entry.txt. The line shows one concrete scene a reader can
// stand in: the blue fire of Kawah Ijen at 2 a.m., sulfur miners
// climbing past with baskets on their shoulders. It names Indonesia
// explicitly and ends on a direct book-now imperative.
//
// No network, no reads outside this repository, Node built-ins only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 2 a.m. in Indonesia, blue fire ripples across Kawah Ijen's crater while sulfur miners climb past you with baskets on their shoulders — book the flight; the mountain is already burning.";

// The gate counts characters (1–280) and rejects whitespace-only text,
// so the file holds exactly the line: no trailing newline, no padding.
// Guard the write so a future edit that breaks the gate fails loudly
// here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
