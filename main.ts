import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late; my GPS said 'recalculating' so many times I assumed we were both lost and stopped to comfort it.";

if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-160 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Local runs may not be able to write /output; the line still prints.
}
console.log(LINE);
