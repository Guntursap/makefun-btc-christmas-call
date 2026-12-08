import { writeFileSync, mkdirSync } from "node:fs";

// Entry gate: /output/entry.txt must be 1-800 characters, so the text below is kept tight (787 chars).
const ENTRY = `Bitcoin outlook — Christmas Day 2026 call

Where BTC stands: Bitcoin trades near $48,000 on 7 December, up about 10% in 24 hours after rebounding from Saturday's low near $40,800 — its weakest since January 2024. BTC is still down roughly 21% on the week and 37% over 30 days.

Drivers into Christmas: (1) the rebound is a short-squeeze — $498M liquidated in a day, 60% shorts — not new demand. (2) The Fed's FOMC decision this week is the swing factor: dovish extends the bounce toward $52,000; hawkish sends BTC back to $44,000. (3) Thin holiday liquidity means wide swings, not a trend.

Call — Christmas Day 2026: base case $52,000, range $44,000–$58,000, confidence 55%. Wrong if the Fed stays hawkish and BTC loses $44,000, or if buyers reclaim $58,000 on real demand.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
process.stdout.write(ENTRY);
