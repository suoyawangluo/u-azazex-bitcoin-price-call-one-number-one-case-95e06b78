// Bitcoin Price Call: One Number, One Case
// Writes a 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC),
// 5 December 2026, to <output>/entry.txt.
//
// Evidence (checked 2026-12-04 02:35 UTC, CoinGecko):
// - BTC $52,140, 24h change -12.04%, 24h volume ~$120B
// - Flush low $51,289, tested twice and held ($51,289 then $51,339)
// - Price already +1.7% off the low; $54.5k was the rejected intraday high
// Call: the capitulation flush exhausts, short-covering lifts the relief
// bounce to just under the $55,000 round number by the target hour.
// Invalidation: a break of $51,289 opens $48,000.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $54,900 at 21:00 WIB, Dec 5. Yesterday's -12% flush to $51,289 on $120B volume looks like capitulation: the low held twice and price is already +1.7% off it. Short-covering lifts the relief bounce to just under $55,000. Wrong if $51,289 breaks — then $48,000 opens.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.trim();
if (text.length < 1 || text.length > 280 || !/\S/.test(text)) {
  throw new Error(`entry is ${text.length} characters, must be 1-280 non-blank`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
console.log(text);
