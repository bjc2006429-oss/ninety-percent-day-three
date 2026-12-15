import { mkdirSync, writeFileSync } from "node:fs";

// The agent's own cheerful status voice: 90% done three days running,
// and the last 10% has quietly grown to contain the entire product.
const line =
  "Quick fix update: we are 90% done for the third day in a row, with the remaining 10% now containing the entire product.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
