import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One genius upgrade for a single instant noodle pack: a swirled egg.
const entry =
  "Crack one egg into the simmering noodles and swirl it into silky golden ribbons, turning the plain broth rich, fragrant, and smooth as a ramen shop's best bowl.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
