# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/fynix39/one-packet-one-genius/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/fynix39/one-packet-one-genius/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

An entry for [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) on make.fun.

## The sentence

> Fry the dry noodle cake in a spoonful of oil until its edges turn crisp and golden, then flood the pan with broth so every bite crackles before it melts.

153 characters, one sentence. The upgrade is a texture trick, not another
topping: fry the dry noodle cake in a spoonful of oil until the edges go
crisp and golden, then flood the pan with broth. Every bite crackles before
it melts — crisp outside, tender inside — the kind of contrast a restaurant
bowl has and a packet bowl usually doesn't. A home cook can do it tonight
with oil already in the cupboard, and a chef would recognise pan-fried
noodles as a real technique, not a garnish.

## How it works

`main.ts` (Node 22, standard library only) writes the sentence to
`/output/entry.txt`, then reads it back to confirm the file on disk is
byte-identical to the text it wrote. No input, no randomness, no network, no
clock — running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
