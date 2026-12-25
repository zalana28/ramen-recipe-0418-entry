[![make.fun · u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/zalana28/ramen-recipe-0418-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636/zalana28/ramen-recipe-0418-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636)

# One-Line Recipe for the Perfect Bowl of Ramen

A complete ramen recipe in a single line — broth, seasoning, noodle
timing, topping, and the trick that makes it memorable:

> Warm the bowl, simmer 750ml water with smashed garlic, ginger and spring-onion greens 10 minutes, whisk in 2 tbsp miso, 1 tbsp tahini, 1 tsp soy and chilli oil, boil fresh ramen 90 seconds apart, add to broth, top with a 6.5-minute egg, sweetcorn and spring onions.

The trick is the first three words: a warmed bowl keeps the broth
steaming to the last sip. Tahini gives the miso broth body without a
long simmer, and boiling the noodles apart keeps their starch out of
the soup.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, at most 280 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
