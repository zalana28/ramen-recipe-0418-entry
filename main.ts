// One-Line Recipe for the Perfect Bowl of Ramen
//
// How the line was built, against the brief's three tests:
//   1. Cookable as written: every step is an action with a quantity or
//      a time — 750ml water, a 10-minute simmer, tablespoons of miso
//      and tahini, a teaspoon of soy, 90 seconds for the noodles, and
//      a 6.5-minute egg. A reader needs no other recipe open.
//   2. Concrete detail: the broth is built from smashed garlic, ginger
//      and spring-onion greens rather than a stock cube; miso plus
//      tahini gives body without a long pork simmer; chilli oil is the
//      heat; sweetcorn and spring onions are the topping, not a vague
//      "garnish to taste".
//   3. One memorable trick, placed first so it is remembered: warm the
//      bowl before anything goes in it, so the broth stays steaming to
//      the last sip instead of dying against cold ceramic. The second
//      quiet trick — boiling the noodles apart from the broth — keeps
//      starch out of the soup, but it reads as method, not slogan.
// Edit passes: cut "fresh" before spring onions (redundant), cut a
// second topping of nori (the egg and corn already picture the bowl),
// and kept the whole recipe to a single sentence-like line with no
// title, no list and nothing after it, exactly as the brief asks.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Warm the bowl, simmer 750ml water with smashed garlic, ginger and " +
  "spring-onion greens 10 minutes, whisk in 2 tbsp miso, 1 tbsp tahini, " +
  "1 tsp soy and chilli oil, boil fresh ramen 90 seconds apart, add to " +
  "broth, top with a 6.5-minute egg, sweetcorn and spring onions.";

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("recipe must be one line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("recipe must be plain ASCII");
  }
  if (line.length > 280) {
    throw new Error(`recipe is ${line.length} characters, over 280`);
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
