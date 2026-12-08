// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One sentence: the single best real-world upgrade for a packet of instant noodles.
// The trick: fry a handful of the dry noodles in hot oil until golden and shattering,
// then scatter them over the bowl — a crunchy, restaurant-style garnish made from
// the packet itself. Vivid (golden, shattering, steaming), kitchen-plausible tonight,
// and fresh: it goes past the obvious egg, cheese or chili oil.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Crisp a handful of the dry noodles in hot oil until golden, then scatter them over the steaming bowl — the shattering crunch turns a packet dinner into a restaurant dish.";
// Guard: the gate requires 1–180 UTF-8 chars, one sentence, no links.
// Judge brief: the upgrade must read as a chef would cook it and a food writer
// would taste it — aroma, texture, sound, colour and taste through concrete detail.
if (TEXT.length < 1 || TEXT.length > 180 || TEXT.includes("\n")) {
  throw new Error("entry text fails the gate: length " + TEXT.length);
}
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
