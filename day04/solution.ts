import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}

function loopBarcode(barcode: string[], k: number): number {
  for (let i = 0; i < barcode.length; i++) {
    const char = barcode[i];
    const charToCompare = barcode[i + k];

    if (char == null || charToCompare == null) break;

    if (char !== "?" && charToCompare === "?") {
      barcode[i + k] = char;
      continue;
    }

    if (char === "?" || char === charToCompare) continue;

    return 0;
  }
  return k;
}

export function solvePart1(lines: string[]): number {
  let totalInstructions = 0;

  lines.forEach((line) => {
    for (let i = 1; i < line.length; i++) {
      const res = loopBarcode([...line], i);
      if (res > 0) {
        totalInstructions += res;
        break;
      }
      if (i + 1 === line.length) {
        totalInstructions += line.length;
        break;
      }
    }
  });

  return totalInstructions;
}

export function solvePart2(lines: string[]): number {
  const mergedLines = lines.join("");
  return solvePart1([mergedLines]);
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
