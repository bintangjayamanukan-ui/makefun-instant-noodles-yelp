// One-line Yelp review, spoken from inside the packet.
// The noodles rate the human who keeps boiling them at 2am.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 199;
const OUTPUT_PATH = "/output/entry.txt";

// Final line: the packet is not supper, it is the emergency contact.
// Exact hour, third packet, unwashed mug and the 9am deadline set the
// scene; the payoff lands as a consequence — sleep will not pick up,
// so the noodles get the call instead.
const review: string =
  "★☆☆☆☆ 2:07am, third packet this week: I'm not dinner, I'm your emergency contact — you only call me, over an unwashed mug, when your 9am deadline flatlines and sleep won't pick up.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...line].length;
  if (count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, over the ${MAX_CHARS} limit`);
  }
  // A Yelp review needs its star rating folded into the voice.
  if (!line.startsWith("★")) {
    throw new Error("entry must open with its star rating");
  }
}

function main(): void {
  validate(review);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, review, "utf8");
  console.log(`${[...review].length} chars: ${review}`);
}

main();
