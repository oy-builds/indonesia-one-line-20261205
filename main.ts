// Indonesia in One Line — writes a single promotional line to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At dawn in Yogyakarta the air smells of clove cigarettes and fried tempeh while Merapi smokes on the horizon — one morning here and the flight home feels like the wrong direction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
