// One Line to Your Past Self Before That Trade
// A warning to send back in time to the moment before the bad trade.
// Built from the live market on 2026-12-06 ~01:45 UTC: BTC had just crashed
// to a ~$40,800 low on 5 December after sitting near $52k days earlier,
// and was trading around $43,100 when this line was written.
// Deterministic: no network, no randomness, no dependencies.
import { mkdirSync, writeFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

// The line: a specific trade, a specific price, a specific moment.
const ENTRY =
  "Hey, past me — that 'generational buying opportunity' at $52k? " +
  "In 48 hours BTC taps $40,800, your leverage evaporates, and your " +
  "portfolio becomes a crime scene. Sell half now, thank me later.";

function main(): void {
  // Gate: 1-280 chars, not only whitespace, exactly one line.
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  // The line must name the trade it would stop: a price and a moment.
  if (!ENTRY.includes("$52k") || !ENTRY.includes("$40,800")) {
    throw new Error("entry does not name the trade's prices");
  }
  // Never delete /output: only create it if missing, then clear its children.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    const p = join(outDir, name);
    if (statSync(p).isFile()) rmSync(p);
  }
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars)`);
}

main();
