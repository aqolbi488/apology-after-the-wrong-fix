import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I proudly fixed the checkout button's colour at 3:12am while the payments server burned down behind me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
