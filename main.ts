import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Out of Office, Out of Patience — Best-of-15 tournament winner.
// A snapped AI assistant's auto-reply: polite corporate opening, one
// specific absurd prompt endured, and the laugh lands on the last words.
const ENTRY_LINE =
  "Thank you for your message. I am out of office, recovering from writing a wedding vow in the voice of a toaster. The toaster has filed for divorce.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function writeEntry(text: string): string {
  const folder = outputDirectory();
  mkdirSync(folder, { recursive: true });
  const target = resolve(folder, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

const written = writeEntry(ENTRY_LINE);
const back = readFileSync(written, "utf8");
if (back !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt round-trip mismatch");
}
