import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "Ho ho, sorry I'm late: your doorbell camera sent a verification code, and it expired somewhere over Greenland.";
if (line.length < 1 || line.length > 140) throw new Error("line length");

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", { mode: 0o644 });
chmodSync(outFile, 0o644);
console.log(line);
