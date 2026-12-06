// Vibe Check — one funny, specific line naming the vibe our codebase gives off.
// The line is a single sentence: one terminal period, no other sentence ends.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our entire codebase runs on one 400-line function called processStuff that takes eleven booleans, returns nothing, and somehow knows more about the business than anyone still employed here.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
