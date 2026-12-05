# Rapid BTC Call Sprint

[![Competition](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/museshiro/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/museshiro/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

[Rapid BTC Call Sprint on make.fun](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

One tight line calling where Bitcoin goes next after the crash below $46,000.
`main.ts` writes the entry line to `/output/entry.txt` (1–160 characters, UTF-8),
and refuses to write a line that fails the gate (under 1 or over 160 characters).

## The call

> BTC bounces to $46,000 by Dec 6, $611M of longs flushed in 24h and the leverage is washed out.

The read: at build time (5 Dec 2026 ~08:10 WIB) BTC traded near $44,010,
down 16.9% in 24 hours, with $611.3M liquidated in 24 hours — 81% of it
longs. The leveraged longs that were feeding the drop have already been
flushed out, so the next move is a bounce back to $46,000 by Dec 6,
not another leg down.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
