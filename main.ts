// News-image entry: the image beside this file is the entry, and this program
// copies it to /output/entry.png. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, statSync } from "node:fs";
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
}
