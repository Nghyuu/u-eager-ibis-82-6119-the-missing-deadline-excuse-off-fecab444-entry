import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse lives in sentence.txt next to this file and is read via
// import.meta.url, so the program never depends on the working directory.
const sentencePath = fileURLToPath(new URL("./sentence.txt", import.meta.url));
const sentence = readFileSync(sentencePath, "utf8").trim();

if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`sentence must be 1-200 chars, got ${sentence.length}`);
}

const wordCount = sentence.split(/\s+/).filter(Boolean).length;
if (wordCount > 30) {
  throw new Error(`sentence must be at most 30 words, got ${wordCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, sentence, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is written; a chmod failure must not fail the run.
}
