// Entry for "What You'd Do With Your Last $100".
// Gate: writes exactly one non-blank UTF-8 line of 1 to 280 characters to /output/entry.txt, with no trailing newline.
// Determinism: the same fixed line is written on every run; there is no input, network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend my last $100 filling my elderly neighbour's fridge with rice, eggs, bread, milk and tea, because she fed me when I was broke and I refuse to eat well while she goes hungry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
