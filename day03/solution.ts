import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}

export function solvePart1(lines: string[]): number {
  let patterns = 0;
  for (let y = 0; y < lines.length - 1; y++) {
    for (let x = 0; x < lines[y].length; x++) {
      if (lines[y][x] === "#") {
        for (
          let calculatedX = x + 1;
          calculatedX < lines[y].length;
          calculatedX++
        ) {
          if (lines[y][calculatedX] === "#") {
            const diff = calculatedX - x;
            const calculatedY = y + diff;
            if (calculatedY >= lines.length) break;
            const squareY = lines[calculatedY];
            if (squareY[x] === "#" && squareY[calculatedX] === "#") {
              patterns += 1;
            }
          }
        }
      }
    }
  }

  return patterns;
}

export function solvePart2(lines: string[]): number {
  const normalPatterns = solvePart1(lines);

  let weirdPatterns = 0;
  for (let y = 0; y < lines.length - 1; y++) {
    for (let x = 0; x < lines[y].length; x++) {
      if (lines[y][x] === "#") {
        weirdPatterns += lookForPattern(lines, y, x);
      }
    }
  }

  return normalPatterns + weirdPatterns;
}

function lookForPattern(lines: string[], foundY: number, foundX: number) {
  let foundRectangles = 0;
  for (let y = foundY + 1; y < lines.length - 1; y++) {
    for (let x = foundX + 1; x < lines[y].length; x++) {
      if (lines[y][x] === "#") {
        try {
          // Do math, check all corners,
          const xDiff = x - foundX;
          const yDiff = y - foundY;
          const c3 = [xDiff + y, x - yDiff];
          const c4 = [xDiff + foundY, foundX - yDiff];

          if (lines[c3[0]][c3[1]] === "#" && lines[c4[0]][c4[1]] === "#") {
            foundRectangles += 1;
          }
          // Negative indices and so on, idc about them
        } catch (e) {}
      }
    }
  }

  return foundRectangles;
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
