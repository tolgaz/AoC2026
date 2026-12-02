# Day 2: Fulminating Farmland

**Language:** Python

## 🚀 Usage

### Set up (first time)

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows (PowerShell)
pip install -r requirements.txt
```

### Run solution

```bash
python solution.py              # Run with input.txt
```

### Run tests

```bash
pytest
```

### Watch mode

Re-runs automatically every time you save. Use one terminal for each.

```bash
ptw . --now --clear                                          # Re-run tests on save
watchfiles "python solution.py" solution.py input.txt        # Re-run solution on save
```

## 📁 Files

- `solution.py` - Main solution code
- `test_solution.py` - Test cases using pytest
- `input.txt` - Puzzle input
- `example.txt` - Example input from problem description
- `requirements.txt` - Python dependencies (pytest, plus pytest-watcher and watchfiles for watch mode)

## Problem

[Advent of Code 2026 - Day 2: Fulminating Farmland](https://adventofcode.com/2026/day/2)

### Part 1

A robot travels along a track of waypoints whose colours repeat in the order red, orange, yellow, green, blue, violet (`roygbv`). It starts on a red waypoint. The input is the robot's program: a string of colour letters.

1. For each letter, the robot moves forward to the next waypoint of that colour. It always moves at least one step, so a letter matching the colour it is standing on means a full lap of 6.
2. Add up the distance travelled for every instruction.

Examples (the first is in `example.txt`):

| Program  | Total distance |
| -------- | -------------- |
| `obbvb`  | 16             |
| `roygbv` | 11             |
| `vbgyor` | 30             |
| `vvvvvv` | 35             |

### Part 2

The program is too short, and the Elves can't type new letters, but they can rearrange the letters already in it.

1. Reorder the program so the robot goes as far as possible. Each time the robot is about to move, give it the remaining instruction that would make it travel the furthest from where it stands.
2. Starting on red, find the total distance travelled by the rearranged program.

Examples:

| Program              | Total distance |
| -------------------- | -------------- |
| `rybryb`             | 32             |
| `vrvbvg`             | 33             |
| `groovyyoyo`         | 55             |
| `roygbvroygbvroygbv` | 103            |
