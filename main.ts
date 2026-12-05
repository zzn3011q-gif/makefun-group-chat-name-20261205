// Group-chat name entry for make.fun competition
// u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
//
// The program is deliberately tiny and deterministic: it holds the single
// approved group-chat name as a literal and writes it, byte for byte, to
// the grader's output path. No input is read, no randomness is used, and
// nothing is fetched from the network, so every run produces the same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line that is the entry. Kept as a single literal so the bytes
// written are exactly the bytes approved for submission.
const GROUP_CHAT_NAME = "Me, the Judge, and 3,000 Rejected One-Liners";

// The grader mounts its output directory at /output. When run locally for
// a smoke test, MAKEFUN_OUTPUT_DIR may point somewhere else instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");

// The gate allows 1 to 140 characters and rejects whitespace-only text.
// Guard the literal here so a future edit that breaks the cap fails loudly
// in local runs instead of silently shipping an invalid entry.
if (GROUP_CHAT_NAME.length < 1 || GROUP_CHAT_NAME.length > 140) {
  throw new Error(
    `entry is ${GROUP_CHAT_NAME.length} characters, outside the 1-140 gate`,
  );
}
if (GROUP_CHAT_NAME.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, GROUP_CHAT_NAME, "utf8");

console.log(`wrote ${target} (${GROUP_CHAT_NAME.length} characters)`);
