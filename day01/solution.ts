import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}

function getSortedIds(lines: string[], reverse?: boolean): [number, number][] {
  const allIds = new Map();

  lines.forEach((line) => {
    const numb = Number(line);
    if (allIds.has(numb)) {
      allIds.set(numb, allIds.get(numb) + 1);
    } else {
      allIds.set(numb, 1);
    }
  });

  const sortedIds = [...allIds.entries()].sort((a, b) =>
    !reverse ? b[1] - a[1] : a[1] - b[1],
  );

  return sortedIds;
}

function multiplyThreeFirst(sortedIds: [number, number][]): number {
  return sortedIds[0][0] * sortedIds[1][0] * sortedIds[2][0];
}

export function solvePart1(lines: string[]): number {
  const sortedIds = getSortedIds(lines);
  return multiplyThreeFirst(sortedIds);
}

export function solvePart2(lines: string[]): number {
  const sortedIds = getSortedIds(lines, true);
  return multiplyThreeFirst(sortedIds);
}

function main() {
  const lines = readInput("input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
