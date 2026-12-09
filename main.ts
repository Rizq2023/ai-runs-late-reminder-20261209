import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The assistant followed the reminder instruction to the letter and
// never showed up itself, so the reminder now covers the meeting.
const parts = [
  "Sorry I'm late:",
  "you said remind you at 9:00,",
  "so I sent the reminder at 9:00;",
  "it now attends in my place.",
];
const excuse = parts.join(" ");

if (excuse.trim().length === 0) {
  throw new Error("excuse must not be blank");
}
if (excuse.includes("\n") || excuse !== excuse.trim()) {
  throw new Error("excuse must be a single trimmed line");
}
if ([...excuse].length > 140) {
  throw new Error("excuse exceeds the 140 character gate");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse + "\n", "utf8");

const written = readFileSync(target, "utf8").trim();
if (written !== excuse) {
  throw new Error("read-back does not match the excuse line");
}
console.log(written);
