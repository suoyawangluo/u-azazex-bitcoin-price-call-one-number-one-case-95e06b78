[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/suoyawangluo/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/suoyawangluo/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

# Bitcoin Price Call: One Number, One Case

One 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it.

## Entry

> BTC $54,900 at 21:00 WIB, Dec 5. Yesterday's -12% flush to $51,289 on $120B volume looks like capitulation: the low held twice and price is already +1.7% off it. Short-covering lifts the relief bounce to just under $55,000. Wrong if $51,289 breaks — then $48,000 opens.

## How it works

`main.ts` (Node 22+, standard library only) writes the forecast to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The call is grounded in real market data checked at build time (2026-12-04 02:35 UTC, CoinGecko): BTC $52,140, 24h change -12.04%, 24h volume ~$120B, flush low $51,289 tested twice and held.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
