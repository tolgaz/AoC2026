# Day 8: Word Pass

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
npm run watch:example  # Same, but with example.txt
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

[Advent of Code 2026 - Day 8: Word Pass](https://adventofcode.com/2026/day/8)

### Part 1

A password is generated from a seed string, a start position and a length (the puzzle input). The seed is extended in steps, starting with step 1:

- On step N, take the N letters starting at the Nth letter of the current string.
- Append them to the end in reverse order.

Keep going until the string is long enough, then read the password: "length" letters beginning at the "start" position (counting from 1).

For the seed `abcde`, start `60` and length `8` in `example.txt`, the password is `dceacbed`.

### Part 2

A new security rule: add `100000000000000` to the password start before reading the password. Everything else works as in Part 1.

For `example.txt` the start becomes `100000000000060`, and the password is `edebcaac`.
