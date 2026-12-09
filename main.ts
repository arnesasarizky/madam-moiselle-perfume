import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mix 10ml perfumer's alcohol with 2 drops bergamot, 2 orange, 1 mandarin; add 2 drops Turkish rose, 2 jasmine, 1 ylang-ylang, 1 mimosa; finish with 1 drop patchouli, vanilla, vetiver, tonka and musk. Rest 4 weeks, shake daily, patch-test — citrus opens, rose blooms, musk lingers.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${chars} characters)`);
