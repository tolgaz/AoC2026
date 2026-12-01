# Day 1: Dusty Shed

**Language:** TypeScript

## 🚀 Usage

### Install dependencies

```bash
npm install
```

### Run solution

```bash
npm start              # Run with input.txt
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

[Advent of Code 2026 - Day 1: Dusty Shed](https://adventofcode.com/2026/day/1)

### Part 1

The input is a list of container ID numbers, one per line, where the same ID shows up many times.

1. Find the three IDs that appear most often.
2. Multiply those three IDs together (the ID values, not how many times they appear).

For the list in `example.txt`, the three most common IDs are 76, 57 and 43, so the answer is `186276`.

### Part 2

The input is the same list as in Part 1.

1. Find the three IDs that appear least often.
2. Multiply those three IDs together.

For the list in `example.txt`, the three least common IDs are 45, 78 and 55, so the answer is `193050`.
