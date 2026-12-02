const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);

const n = input[0];
const numbers = input.slice(1, n + 1);
const x = input[n + 1];

const seen = new Set();
let answer = 0;

for (const number of numbers) {
  const needed = x - number;

  if (seen.has(needed)) {
    answer++;
  }

  seen.add(number);
}

console.log(answer);