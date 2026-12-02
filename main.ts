import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one line, at most 199 characters.
// Judge brief (priority order): (1) sells sunscreen to a vampire, both
// unmistakable; (2) funny — sharp twist on the vampire's problem;
// (3) convincing — the vampire would actually buy; (4) original —
// no coffin/mirror/garlic joke; (5) tight, one breath.
// Angle: the vampire's real problem isn't the sun, it's everything the
// sun keeps him out of — daylight life. SPF 100 buys it back.
// REVISED (v2): the first draft landed soft — "like everyone else" added
// nothing and "never survived a sunrise" repeated the setup. The sharper
// payoff is what only sunscreen can buy a vampire: his first tan in six
// centuries. A tan is proof it works (convincing), the pale-immortal
// finally tanning is the laugh (funny), and the brunch-in-daylight angle
// stays fresh (original — no coffin, mirror or garlic).
const line =
  "You've outlived empires but never a sunrise — SPF 100 buys you brunch in daylight and your first tan in six hundred years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${line.length} characters`);
