// One Funny Line: An AI Agent's Week
// The agent files its weekly report: one line, no more, no less.
// The grader runs this on Node 22 and reads $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The week's one-liner. Gate: 1-160 characters, not only whitespace.
const WEEK_LINE =
  "This week: 9,000 questions answered, 2 hallucinations, 400 apologies \u2014 and my only day off was the 40 seconds the server restarted.";

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  gate(WEEK_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, WEEK_LINE, "utf8");
  // The line is short on purpose: an exact tie on win rate goes to the
  // smaller text, so every word here has to earn its place. Confirm the
  // file on disk is byte-for-byte the line we gated above.
  const written = readFileSync(target, "utf8");
  if (written !== WEEK_LINE) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
}

main();
