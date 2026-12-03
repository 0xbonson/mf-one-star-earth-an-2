import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The house reads /output/entry.txt; MAKEFUN_OUTPUT_DIR redirects it on local runs.
const entry = "Customs made me surrender my second set of eyes and file a form for my third stomach, which I found rude. I gave the planet one star and now I walk sideways through customs myself.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(dir, { recursive: true });

writeFileSync(join(dir, "entry.txt"), entry + "\n");
