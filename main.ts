import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const targetFolder = "/output";
const targetPath = join(targetFolder, "entry.txt");
const charCap = 140;
const wordCap = 20;

const line =
  "I heard the alarm, waited for a round number, missed 7:10, and 8:00 felt rushed so I took 9:00.";

function checkConstraints(candidate: string): void {
  const chars = [...candidate].length;
  const words = candidate.trim().split(/\s+/).filter(Boolean).length;
  if (candidate.trim().length === 0) {
    throw new Error("Line cannot be blank");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("Line cannot contain line breaks");
  }
  if (chars > charCap) {
    throw new Error(`Line has ${chars} chars; limit is ${charCap}`);
  }
  if (words > wordCap) {
    throw new Error(`Line has ${words} words; limit is ${wordCap}`);
  }
}

function saveLine(candidate: string): void {
  checkConstraints(candidate);
  if (candidate !== candidate.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (!existsSync(targetFolder)) {
    mkdirSync(targetFolder, { recursive: true, mode: 0o755 });
  }
  writeFileSync(targetPath, candidate, { encoding: "utf8", mode: 0o644 });
  chmodSync(targetPath, 0o644);
  const saved = readFileSync(targetPath, "utf8");
  if (saved !== candidate) {
    throw new Error("Saved output did not match expected line");
  }
}

saveLine(line);
