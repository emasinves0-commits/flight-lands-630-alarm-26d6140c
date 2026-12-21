import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short line: the funniest excuse for sleeping through your alarm.
// The gag: a mislabelled alarm turns the sleeper into a passenger,
// so half-asleep logic outsources the driving to somebody else.
const excuse =
  "Sorry — I labelled my alarm 'flight lands 6:30' and slept like someone else was driving.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  // Keep the spoken half-asleep voice intact: no title, no framing.
  const line = excuse.replace(/\s+/g, " ").trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

main();
