#!/usr/bin/env python3
"""
Advent of Code 2026 - Day 2
"""
from pathlib import Path
from enum import Enum

def read_input(filename):
    """Read the input file."""
    # Get the directory where this script is located
    script_dir = Path(__file__).parent
    filepath = script_dir / filename
    with open(filepath, 'r') as f:
        return f.read().strip()


def parse_input(data):
    """Parse the input data into a suitable format."""
    splitData = list(data)
    return splitData

class ColorValue(Enum):
    r = 1
    o = 2
    y = 3
    g = 4
    b = 5
    v = 6

def calculateFromStartToStop(curr, new): 
    if new < curr: 
        distToEnd = len(ColorValue) - curr
        length = distToEnd + new
        return length
    elif new > curr:
        length = new - curr
        return length
    else: 
        return len(ColorValue)

def calculatePathLength(data): 
    curr = ColorValue.r.value
    dist = 0

    for code in data:
        new = ColorValue[code].value
        dist += calculateFromStartToStop(curr, new)
        curr = new

    return dist

def part1(data):
    """Solve part 1 of the puzzle."""
    return calculatePathLength(data)

def part2(data):
    """Solve part 2 of the puzzle."""
    allCodes = {
        ColorValue.r.value: 0,
        ColorValue.o.value: 0,
        ColorValue.y.value: 0,
        ColorValue.g.value: 0,
        ColorValue.b.value: 0,
        ColorValue.v.value: 0,
    }

    for code in data:
        allCodes[ColorValue[code].value] += 1

    curr = ColorValue.r.value
    list = []
    for _ in range(len(data)):
        if allCodes.get(curr): 
            list.append(ColorValue(curr).name)
            allCodes[curr] -= 1
        else:
            longestIndex = getLongestIndex(curr, allCodes)
            list.append(ColorValue(longestIndex).name)
            allCodes[longestIndex] -= 1
            curr = longestIndex

    return calculatePathLength(list)


def getLongestIndex(curr, allCodes): 
    initialValue = curr
    curr -= 1

    while initialValue != curr:
        if curr == 0: 
            curr = len(ColorValue)
        if allCodes.get(curr): 
            return curr
        curr -= 1

def main():
    # Read input
    data = read_input('input.txt')
    parsed_data = parse_input(data)

    # Solve part 1
    result1 = part1(parsed_data)
    print(f"Part 1: {result1}")

    # Solve part 2
    result2 = part2(parsed_data)
    print(f"Part 2: {result2}")


if __name__ == "__main__":
    main()
