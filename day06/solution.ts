import * as fs from "node:fs";
import * as path from "node:path";

export function readInput(filename: string): string[] {
  const filepath = path.join(__dirname, filename);
  return fs.readFileSync(filepath, "utf-8").trim().split(/\r?\n/);
}

type Wires = Map<number, Set<number>>;

function parseWires(lines: string[]): Wires {
  const wires: Wires = new Map();
  const connect = (a: number, b: number) => {
    if (!wires.has(a)) wires.set(a, new Set());
    wires.get(a)!.add(b);
  };

  for (const line of lines) {
    const [light, others] = line.split("-");
    for (const other of others.split(",")) {
      connect(Number(light), Number(other));
      connect(Number(other), Number(light));
    }
  }

  return wires;
}

export function solvePart1(lines: string[]): number {
  const wires = parseWires(lines);
  const distanceToCorner = new Map<number, number>();

  function visit(light: number, distance: number) {
    const known = distanceToCorner.get(light);
    // Already reached this light at least as fast, nothing new to learn
    if (known !== undefined && known <= distance) return;

    distanceToCorner.set(light, distance);
    for (const neighbour of wires.get(light)!) {
      visit(neighbour, distance + 1);
    }
  }

  // Corners are the only lights with 2 wires
  for (const [light, neighbours] of wires) {
    if (neighbours.size === 2) visit(light, 0);
  }

  // The middle light is the one furthest from its nearest corner
  const [middle] = [...distanceToCorner].sort((a, b) => b[1] - a[1])[0];
  return middle;
}
export function solvePart2(lines: string[]): number {
  // TODO: Implement part 2 solution

  return 0;
}

function main() {
  const lines = readInput(process.argv[2] ?? "input.txt");
  console.log(`\nPart 1: ${solvePart1(lines)}`);
  console.log(`\nPart 2: ${solvePart2(lines)}`);
}

if (require.main === module) {
  main();
}
