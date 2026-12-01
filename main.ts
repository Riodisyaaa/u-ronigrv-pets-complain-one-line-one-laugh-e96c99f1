// Pets Complain: One Line, One Laugh
// Writes a single-line complaint from a cat about its human to /output/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace, single line.
// The line: a cat sees straight through its human's baby-voiced euphemism for
// the vet, and names the human. One pet's vet day, no setup, no filler.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You call the vet 'the nice lady.' I know what a carrier is, Karen.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} is outside the 1-140 character gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
