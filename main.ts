// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
// Writes one committed Bitcoin price call to /output/entry.txt.
// The line: direction + level + timeframe + the signal behind it.
// Context at build time (5 Dec 2026 ~08:10 WIB): BTC ~$44,010, -16.9% in 24h,
// $611.3M liquidated in 24h, 81% of it longs — the forced selling is done,
// so the call is a bounce to $46,000 by Dec 6.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC bounces to $46,000 by Dec 6, $611M of longs flushed in 24h and the leverage is washed out.";

// Gate check, mirroring the bounty gate: 1-160 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  console.error(`entry line invalid: ${LINE.length} chars`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error(err);
  process.exit(1);
}
