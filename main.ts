import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse for Being Late, squeezed into 120
// characters. The cat is not an obstacle, she is management: keys held
// hostage, throne defended, complaint filed through proper channels.
const line =
  "Sorry, my cat sat on my keys, then filed a complaint when I moved the only warm throne in the apartment.";

const gateLimit = 120;
const counted = [...line].length;
if (counted < 1 || counted > gateLimit) {
  throw new Error(`line counts ${counted} characters; the gate stops at ${gateLimit}`);
}
if (line.includes("\n")) {
  throw new Error("the cat allows one line only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt drifted from the line above");
}

console.log(`${line} (${counted}/${gateLimit} characters)`);
