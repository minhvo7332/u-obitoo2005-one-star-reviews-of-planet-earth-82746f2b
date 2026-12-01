// One-Star Reviews of Planet Earth — v1
// A single one-line 1-star review of Planet Earth (95 chars, under the
// 159-char sealed gate). Fully deterministic: no input, no network, no
// randomness — the same bytes on every run. Writes the review to
// /output/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star: the landlord never fixes the weather, the Wi-Fi is just birds, and checkout is death.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", REVIEW, { encoding: "utf8", mode: 0o644 });
  process.stdout.write(REVIEW + "\n");
}

main();
