import { mkdirSync, writeFileSync } from "node:fs";

// The unsent line: my late-night fix, the boss's morning summary.
const line =
  "You marked my 11:48 p.m. fix 'great teamwork' and your 9 a.m. summary of it 'leadership' — same commit, different font size.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
