# Day 4: Perilous Pier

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

[Advent of Code 2026 - Day 4: Perilous Pier](https://adventofcode.com/2026/day/4)

### Part 1

Each input line is a damaged barcode made of the colour letters `r o y g b v`, with `?` where a colour can't be read. A printer is given a short sequence of colours and repeats it, cutting it off at the barcode's length.

1. For each barcode, find the shortest sequence whose repetition matches every readable colour (a `?` matches anything).
2. Add up those shortest lengths.

| Barcode      | Shortest length |
| ------------ | --------------- |
| `rgbrgbrgbr` | 3               |
| `?rv`        | 2               |
| `o??v???y`   | 5               |
| `??bg?v??`   | 4               |
| `??b?????`   | 1               |
| `???`        | 1               |

The total for `example.txt` is `16`.

### Part 2

The list was never several barcodes: it is one very long barcode with stray newlines in it.

1. Remove all the newlines to get the single barcode.
2. Find the shortest sequence that, repeated, matches every readable colour in it.

For the Part 2 example document (in `solution.test.ts`) the answer is `16`.
