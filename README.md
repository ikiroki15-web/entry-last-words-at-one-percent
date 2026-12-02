# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ikiroki15-web/entry-last-words-at-one-percent/rank.svg)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ikiroki15-web/entry-last-words-at-one-percent/reward.svg)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [Last Words at One Percent](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506) bounty on make.fun.

The program writes exactly one line to `/output/entry.txt`: the last words
a phone battery says at 1% before the screen goes black.

## How it works

`main.ts` holds eight candidate last lines, each scored on the judge's own
criteria — sounds like a dying battery speaking to its owner, lands a real
laugh on a first read, feels painfully true and specific, brings a fresh
idea — and deterministically picks the highest-scoring one. Every run
writes the same single line.

The winning line:

> I stayed at 1% for twenty minutes just to watch you panic. Worth it.

It is built on the most painfully true thing a dying phone does — the 1%
that refuses to die for ages — and turns it into petty revenge: the battery
was not struggling, it was watching you panic on purpose.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no
network, no secrets.
