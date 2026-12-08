import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}

function extractData(
  lines: string[],
  lengthPrefix?: number,
): {
  seed: string;
  passwordStart: number;
  passwordLength: number;
} {
  return {
    seed: lines[0].split(":")[1].trim(),
    passwordStart: Number(lines[1].split(":")[1].trim()) + (lengthPrefix ?? 0),
    passwordLength: Number(lines[2].split(":")[1].trim()),
  };
}

function generatePassword({
  seed,
  passwordStart,
  passwordLength,
}: {
  seed: string;
  passwordStart: number;
  passwordLength: number;
}): string[] {
  const generatedPassword = seed.split("");

  for (let i = 0; i < Infinity; i++) {
    if (generatedPassword.length >= passwordLength + passwordStart) break;
    const NLetters = generatedPassword.slice(i, i + i + 1);
    generatedPassword.push(...NLetters.reverse());
  }

  return generatedPassword;
}

export function solvePart1(lines: string[]): string {
  const { seed, passwordStart, passwordLength } = extractData(lines);
  const generatedPassword = generatePassword({
    seed,
    passwordLength,
    passwordStart,
  });

  const finalPassword = generatedPassword
    .slice(passwordStart - 1, passwordStart + passwordLength - 1)
    .join("");

  return finalPassword;
}

function getStep(
  position: number,
  seedSize: number,
): { N: number; length: number } {
  let N = 0;
  let length = seedSize;

  while (length < position) {
    N++;
    length += N;
  }

  return { N, length };
}

// I also thought of another way to solve this, reusing the Part 1 loop:
// generate and store the string until it is big enough (about 29 million
// letters), then only count the length without storing new letters. When the
// count reaches the password, read those letters from the stored part. It works
// because step N copies positions N to 2N-1, which are near the start.
export function solvePart2(lines: string[]): string {
  const { seed, passwordStart, passwordLength } = extractData(
    lines,
    100000000000000,
  );

  // Length is the lenght of the generated string
  // N is amount of rouinds it took to get there
  // position is which index we are on

  const result = [];
  for (
    let passwordCharNumber = passwordStart;
    passwordCharNumber < passwordStart + passwordLength;
    passwordCharNumber++
  ) {
    let position = passwordCharNumber;
    while (position > seed.length) {
      const { N, length } = getStep(position, seed.length);

      let offset = position - (length - N) - 1;
      position = 2 * N - 1 - offset;
    }

    result.push(seed[position - 1]);
  }

  return result.join("");
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
