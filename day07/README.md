# Day 7: Lava Flows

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

[Advent of Code 2026 - Day 7: Lava Flows](https://adventofcode.com/2026/day/7)

### Part 1

The input is a list of instructions describing 2D locations, each named with capital letters. A location is given in one of three ways:

| Instruction               | Meaning                                       |
| ------------------------- | --------------------------------------------- |
| `X is at 123,456`         | X is at those coordinates                     |
| `Y is -2,+8 from X`       | Y is found by moving that offset from X       |
| `Z is between X and Y`    | Z is exactly halfway between X and Y          |

The lines are in no particular order, and many describe locations that don't matter.

1. Follow the instructions as needed to work out where `SHOVEL` is.
2. Give its coordinates as `x,y`.

For the instructions in `example.txt` the answer is `10185,13797`.

### Part 2

The shovel is found, but the barrel itself was buried under a giant X, and the same location instructions are the only clue.

1. Look at the instructions again.
2. Give the coordinates of the X as `x,y`.

The puzzle gives no example for this part.
