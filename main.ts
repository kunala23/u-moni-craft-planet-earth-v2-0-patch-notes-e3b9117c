// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes a single patch-note line for Planet Earth v2.0 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The line is a fixed, hand-written changelog entry: a genuine fix, in a
// straight engineer's voice, recasting a true and mildly annoying fact
// about the world (coastal rain arriving sideways) as a software change
// (a rounding error in the wind module). No input is read, no network is
// used, and nothing is written outside the output directory.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry line. 110 characters: inside the gate's 1-180 range.
const LINE =
  "Fixed: rain now falls straight down in coastal regions; sideways rain was a rounding error in the wind module.";

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

  // Create the output directory if it is missing. Only files inside it
  // are ever chmodded; the directory itself is never chmodded, removed,
  // or renamed.
  mkdirSync(outDir, { recursive: true });

  const chars = [...LINE].length;
  if (chars < 1 || chars > 180 || LINE.trim().length === 0) {
    throw new Error(`entry line must be 1-180 characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, { encoding: "utf8" });
  // File inside the output directory only: 0644.
  chmodSync(target, 0o644);

  // Self-check: read the file back and refuse to exit cleanly unless the
  // bytes on disk are exactly the validated entry line.
  const onDisk = readFileSync(target, { encoding: "utf8" });
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk does not match the validated entry");
  }
}

main();
