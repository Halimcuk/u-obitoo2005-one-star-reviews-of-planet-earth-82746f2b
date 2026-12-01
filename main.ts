// One-Star Reviews of Planet Earth — make.fun entry.
// Writes one plain-text line (151 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no clock reads.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a 1-star review of Planet Earth, landlord edition
// (151 characters, one line, no trailing newline).
const ENTRY =
  "One star. The landlord (the sun) cranks the heat to 40°C, floods the basement each spring, and still charges rent in oxygen. Would not renew the lease.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate: the entry must be a single line of 1-159 characters.
  if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.includes("\n")) {
    throw new Error(`entry must be one line of 1-159 characters, got ${ENTRY.length}`);
  }
  // Create /output if missing, then clear its contents one entry at a
  // time. Never remove /output itself: the grader mounts it as a volume
  // and removing the mount point fails with EBUSY.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
}

main();
