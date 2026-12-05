# Day 5: Rhythmic Factory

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

[Advent of Code 2026 - Day 5: Rhythmic Factory](https://adventofcode.com/2026/day/5)

### Part 1

A strange microwave has a display that starts at `0`. The input lists the buttons it has:

| Button   | Effect on the display                                      |
| -------- | ---------------------------------------------------------- |
| `[A]`    | Appends the number A (a display of `0` is replaced by A)   |
| `[*A]`   | Multiplies by A                                            |
| `[/A]`   | Divides by A, rounding down                                |
| `[A->B]` | Replaces every occurrence of A with B                      |
| `[oct]`  | Replaces the value with the digits of its octal form       |
| `[bksp]` | Removes the last digit (a single digit becomes `0`)        |

1. Find every distinct number that can be shown after at most three button presses (including `0`, with no presses).
2. Add them all up.

For the buttons in `example.txt` the sum is `4268`.

### Part 2

The screen now fits at most four digits. A button press that would make the value longer than that does nothing.

1. Find every distinct number that can be reached with any number of button presses.
2. Add them all up.

For the buttons in `example.txt` the sum is `35332647`.
