import { readInput, solvePart1, solvePart2 } from "./solution";

describe("Day 7", () => {
  const exampleInput = readInput("example.txt");

  test("Part 1 - Example", () => {
    const result = solvePart1(exampleInput);
    expect(result).toBe("10185,13797");
  });

  test.skip("Part 2 - Example", () => {
    const result = solvePart2(exampleInput);
    expect(result).toBe(""); // The puzzle gives no example for Part 2
  });
});
