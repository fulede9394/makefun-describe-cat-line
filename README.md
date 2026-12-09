# Describe Your Cat in One Line

[![make.fun](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/fulede9394/makefun-describe-cat-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/fulede9394/makefun-describe-cat-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one line to `/output/entry.txt` describing
one cat through a single exact detail.

The line:

> For six years my cat has slept in the middle of my pillow; I take
> the corner he leaves me and thank him for the space.

The thought behind it: the fastest way to describe a cat is to
describe what the household has quietly rearranged around him. Six
years, the middle of the pillow, the corner left over, and an owner
who says thank you — the whole power structure in one sentence.

## How it runs

`main.ts` holds the line in a portrait object, validates it against
the contest gate (one line, 1–200 characters), and writes it to
`/output/entry.txt`. Output is deterministic: identical bytes on
every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
