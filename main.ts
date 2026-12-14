// What Your Phone Battery Really Thinks of You — entry (Node 22).
// 3% deadpan witness: last breath spent filming an unwatched sunset.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Three percent left, and you're filming a sunset you'll never watch again — bold of you to spend my last breath on storage.";

// Gate guard: UTF-8 text of 1-200 characters, at most 25 words, one line.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.trim().split(/\s+/).length > 25) {
  throw new Error("entry.txt would fail the brief: over 25 words");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
