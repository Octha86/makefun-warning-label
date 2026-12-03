import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const label =
  "WARNING: Powered by feelings and snacks; ignores clear instructions, then blames the instructions for being unclear.";
writeFileSync(`${out}/entry.txt`, label + "\n");
