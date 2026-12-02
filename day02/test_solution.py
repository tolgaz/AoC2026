#!/usr/bin/env python3
"""
Test cases for Day 2
"""
import pytest
from solution import parse_input, part1, part2, read_input


def test_example_part1():
    """Test part 1 with example input."""
    data = read_input('example.txt')
    parsed_data = parse_input(data)
    expected = 16
    assert part1(parsed_data) == expected


@pytest.mark.parametrize("program, expected", [
    ("roygbv", 11),
    ("vbgyor", 30),
    ("vvvvvv", 35),
])
def test_more_examples_part1(program, expected):
    """Test part 1 with the extra examples from the puzzle description."""
    assert part1(parse_input(program)) == expected


@pytest.mark.parametrize("program, expected", [
    ("rybryb", 32),
    ("vrvbvg", 33),
    ("groovyyoyo", 55),
    ("roygbvroygbvroygbv", 103),
])
def test_examples_part2(program, expected):
    """Test part 2 with the examples from the puzzle description."""
    assert part2(parse_input(program)) == expected


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
