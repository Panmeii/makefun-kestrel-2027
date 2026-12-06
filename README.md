# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg?utm_source=make.fun&utm_medium=badge&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Panmeii/makefun-kestrel-2027/rank.svg?utm_source=make.fun&utm_medium=badge&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Panmeii/makefun-kestrel-2027/reward.svg?utm_source=make.fun&utm_medium=badge&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Entry for the [make.fun](https://make.fun) bounty
**[One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)** —
one bold, checkable prediction about Bitcoin and AI in 2027, in a single line
of at most 180 characters. No essays, no hedges.

Referral code: `8nt1dqan`

## The entry

> In 2027, an AI agent mines its first Bitcoin block with zero human help — and Bitcoin closes the year above $250,000.

117 characters, one line. Two checkable claims: an AI agent mines its first
Bitcoin block with zero human intervention, and Bitcoin closes 2027 above
$250,000. Either one failing makes the line wrong — that is the point.

## Run

```sh
node main.ts
```

Requires Node 22. The program prints the line to stdout and writes the same
line, byte for byte and with no trailing newline, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

Before writing anything, `verifyGate()` enforces the brief: exactly one line,
1–180 characters, names Bitcoin, AI and 2027, carries a concrete price
threshold and a named first-time event, and contains no hedge word. A
violation fails the run with a non-zero exit instead of shipping a line the
gate would refuse. The written file is read back and re-validated.

## License

MIT — see [LICENSE](LICENSE).
