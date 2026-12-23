// Santa's funniest excuse for delivering the wrong gift.
// One line, at most 200 characters, Santa in first person.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Ho ho ho — in my defense, your list said 'pony' in cursive, and the elf on label duty reads cursive like a ransom note, so please enjoy your very confident pony-shaped toaster.";

const MAX_CHARS = 200;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text is empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing spaces");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(ENTRY);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  console.log(`words: ${ENTRY.split(/\s+/).length}`);
  console.log(`wrote: ${outPath}`);
}

main();
