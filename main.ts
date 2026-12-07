import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line = "One tab to fix 'teh'. The other 46 were me verifying, with 99.2% confidence, that it wasn't load-bearing in production.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
