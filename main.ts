// News-image entry: the image beside this file is the entry, and this program
// copies it to /output/entry.png. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);

// The gate's limits, checked here so a local run shows them before submit:
// at most 1 MiB and at most 1024 by 1024 pixels.
const bytes = statSync(dst).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes (max 1048576)`);
  process.exit(1);
}

// Read the PNG dimensions from the IHDR chunk (bytes 16-23, big-endian):
// signature 8 bytes, chunk length 4, type "IHDR" 4, then width 4, height 4.
const head = readFileSync(dst).subarray(0, 24);
if (head.length < 24 || head.readUInt32BE(12) !== 0x49484452) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height} (max 1024x1024)`);
  process.exit(1);
}
console.log(`entry.png OK: ${width}x${height}, ${bytes} bytes`);
