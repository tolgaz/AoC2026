import { readInput, solvePart1, solvePart2 } from "./solution";

describe("Day 4", () => {
  const exampleInput = readInput("example.txt");

  test("Part 1 - Example", () => {
    const result = solvePart1(exampleInput);
    expect(result).toBe(16);
  });

  // Each barcode from the example on its own
  test.each<[string, number]>([
    // ["rgbrgbrgbr", 3],
    // ["?rv", 2],
    // ["o??v???y", 5],
    // ["??bg?v??", 4],
    // ["??b?????", 1],
    //   ["???", 1],
    ["rorov", 5],
    //  ["yrrorrrrrrrrrrrrrrrrrrrrrrrrrrrrr?", 33],
  ])("Part 1 - barcode %s needs %i", (barcode, expected) => {
    expect(solvePart1([barcode])).toBe(expected);
  });

  test.skip("Part 2 - Example", () => {
    const result = solvePart2(exampleInput);
    expect(result).toBe(0); // Update with expected value
  });
});
