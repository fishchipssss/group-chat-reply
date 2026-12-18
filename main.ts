// The One Reply That Ends Any Group-Chat Argument — make.fun entry.
// Writes one message that stops a heated group chat to entry.txt in
// the output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened: the dare plus "I'll wait" freezes the thread instead of
// merely advising everyone to sleep on it.
const entry =
  "Everyone screenshot your last message, read it tomorrow, and tell me if you'd still send it — I'll wait.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
