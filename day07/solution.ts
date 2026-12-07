import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}
type Point = [number, number];
type Instruction =
  | { type: "AT"; at: Point }
  | { type: "BETWEEN"; between: [string, string] }
  | { type: "FROM"; offset: Point; source: string };

const parsePoint = (text: string) => text.split(",").map(Number) as Point;

function parseInstructions(lines: string[]): Map<string, Instruction> {
  const instructions = new Map<string, Instruction>();

  for (const line of lines) {
    const words = line.split(" ");
    const name = words[0];

    if (words[2] === "at") {
      instructions.set(name, { type: "AT", at: parsePoint(words[3]) });
    } else if (words[2] === "between") {
      instructions.set(name, {
        type: "BETWEEN",
        between: [words[3], words[5]],
      });
    } else {
      instructions.set(name, {
        type: "FROM",
        offset: parsePoint(words[2]),
        source: words[4],
      });
    }
  }

  return instructions;
}

function travel(instructions: Map<string, Instruction>, name: string): Point {
  const instruction = instructions.get(name)!;

  switch (instruction.type) {
    case "AT":
      return instruction.at;
    case "BETWEEN": {
      const [a, b] = instruction.between.map((n) => travel(instructions, n));
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    }
    case "FROM": {
      const [x, y] = travel(instructions, instruction.source);
      return [x + instruction.offset[0], y + instruction.offset[1]];
    }
  }
}

export function solvePart1(instructions: string[]): string {
  return travel(parseInstructions(instructions), "SHOVEL").join(",");
}

export function solvePart2(lines: string[]): string {
  // TODO: Implement part 2 solution
  return "";
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
