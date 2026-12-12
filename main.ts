import { mkdirSync, writeFileSync } from "node:fs";

// One honest popup line: the restart arrives mid-work, names exactly
// what it will destroy, and admits the update itself is the gamble.
const line =
  "Restart required to install updates. Your 40 unsaved tabs, the half-written email, and 3 hours of unsaved work will be traded for an update nobody asked for and a progress bar stuck at 87%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
