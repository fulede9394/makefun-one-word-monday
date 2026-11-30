// One Word Monday — "Reboot"
// Monday, summed up in a single word: the whole weekend shuts down
// and the week boots back up, slowly, with too many tabs still open.
import { promises as fsPromises } from "node:fs";
import { dirname, join } from "node:path";

const entryConfig = {
  // The one word that sums up Monday: a cold restart after the weekend.
  chosenWord: "Reboot",
  targetDir: "/output",
  targetFile: "entry.txt",
  maxChars: 16,
};

function validate(word: string): void {
  const trimmed = word.trim();
  if (trimmed.length === 0) throw new Error("entry word must not be blank");
  if (trimmed.length > entryConfig.maxChars) {
    throw new Error(`entry word exceeds ${entryConfig.maxChars} characters`);
  }
  if (/\s/.test(trimmed)) throw new Error("entry must be exactly one word");
  if (/[^A-Za-z]/.test(trimmed)) throw new Error("entry must be letters only");
}

async function writeEntry(): Promise<string> {
  validate(entryConfig.chosenWord);
  const outPath = join(entryConfig.targetDir, entryConfig.targetFile);
  await fsPromises.mkdir(dirname(outPath), { recursive: true });
  await fsPromises.writeFile(outPath, entryConfig.chosenWord, "utf8");
  return outPath;
}

const writtenPath = await writeEntry();
console.log(`Wrote Monday in one word to ${writtenPath}`);
