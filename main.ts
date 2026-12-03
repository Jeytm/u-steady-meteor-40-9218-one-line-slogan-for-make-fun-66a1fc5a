// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the slogan to /output/entry.txt (gate: UTF-8 text, 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const slogan = "Build. Battle. Bank. make.fun.";

// Gate guard: the sealed scorer only accepts 1-140 chars of non-whitespace text.
if (slogan.length < 1 || slogan.length > 140 || !slogan.trim()) {
  throw new Error(`Slogan fails the gate: ${slogan.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
console.log(`Wrote ${slogan.length} chars to /output/entry.txt:`);
console.log(slogan);
