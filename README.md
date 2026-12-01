# The Useless Invention Pitch Tank

[![make.fun](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/toirant/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/rank.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/toirant/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/reward.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

One line, 200 characters or fewer, selling a completely useless everyday
invention to a sharp-tongued investor — for the make.fun bounty
[The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).

## The pitch

> Meet the Re-Charger: a phone charger that plugs into your phone and drains
> your battery to charge itself. Your phone dies in an hour — but the
> charger? Fully charged forever.

A made-up object with a name, an ordinary job it does worse than nothing,
and a straight face throughout: the charger charges itself by draining the
phone it is meant to charge, and the pitch closes on its strongest beat —
the charger wins, the customer loses, and the investor is asked to fund it
anyway.

## How it works

`main.ts` (Node 22, no dependencies, no network) validates the pitch
against the gate — 1 to 200 characters, a single line, not only white
space — and writes it to `/output/entry.txt`.

```sh
node main.ts
```

Local run: writes 174 characters, one line, valid UTF-8. There is no local
grade for this bounty; the server grades every entry.
