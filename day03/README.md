# Day 3: Foggy Forest

**Language:** TypeScript

## 🚀 Usage

### Install dependencies

```bash
npm install
```

### Run solution

```bash
npm start              # Run with input.txt
npm run watch          # Re-run on every save
npm run watch:example  # Same, but with example.txt (short output)
```

### Run tests

```bash
npm test
npm run test:watch     # Re-run on every change
```

### Build (type check)

```bash
npm run build
```

## 📁 Files

- `solution.ts` - Main solution code
- `solution.test.ts` - Test cases using Jest
- `input.txt` - Puzzle input
- `example.txt` - Example input from problem description
- `package.json` - NPM configuration
- `tsconfig.json` - TypeScript configuration
- `jest.config.js` - Jest test configuration

## Problem

[Advent of Code 2026 - Day 3: Foggy Forest](https://adventofcode.com/2026/day/3)

### Part 1

The input is a map of a forest, drawn as a grid where `#` is a tree and `.` is ground.

1. Look for squares aligned with the grid that have a tree on all four corners. Only the corners matter, and squares of every size count.
2. Count how many such squares the map contains.

For the map in `example.txt` the answer is `1`. A 5×5 map filled entirely with trees contains `30`.

### Part 2

Same map, but the squares may now be rotated to any angle.

1. Count every square with a tree on all four corners, grid-aligned or tilted.

The map in `example.txt` still contains `1`. A 7×7 map filled entirely with trees contains `196`.
