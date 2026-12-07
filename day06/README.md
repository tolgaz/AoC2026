# Day 6: Obscured Airfield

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

[Advent of Code 2026 - Day 6: Obscured Airfield](https://adventofcode.com/2026/day/6)

### Part 1

The airfield has a large, square grid of lights, and each light is wired to its orthogonally adjacent neighbours (no diagonals). The input is a tangled instruction manual with one line per light, such as `5-7,6,2`, meaning light 5 is wired to lights 7, 6 and 2. Connections work both ways.

1. Use the wire connections to work out how the lights are laid out in the grid.
2. Find the ID of the light exactly in the middle of the grid.

For the manual in `example.txt` the middle light is `6`.

### Part 2

The lights are now untangled, but the grid's orientation is unknown. It can be flipped and rotated into the right position by pinning three lights to coordinates: light `1` at `47,30`, light `2` at `29,59` and light `3` at `56,35`.

1. Lay the grid out using the wires, then flip and rotate it so lights `1`, `2` and `3` land on those coordinates.
2. Find the coordinates of the light with ID `2026`.

The example uses smaller coordinates instead: light `1` at `11,20`, light `2` at `10,22` and light `3` at `12,20`. With those, light `7` ends up at `12,22`.
