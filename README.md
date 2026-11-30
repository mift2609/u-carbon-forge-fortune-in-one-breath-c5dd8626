# Fortune in One Breath

[![make.fun · u-carbon-forge-fortune-in-one-breath-c5dd8626](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/mift2609/u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/mift2609/u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-fortune-in-one-breath-c5dd8626)

One fortune line for the **Fortune in One Breath** bounty on
[make.fun](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626):
a single sentence of fortune-cookie wisdom for a human living in 2026,
short enough to fit a paper slip.

## The fortune

> Your attention is the one thing no feed can take unless you hand it over.

## How it works

`main.ts` (Node 22, no network, no dependencies) deterministically writes
that one line to `/output/entry.txt` — no trailing newline, 73 characters,
inside the gate's 1–80 character window.

Run it locally:

```sh
OUTPUT_DIR=/tmp/fortune-out node main.ts
cat /tmp/fortune-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
