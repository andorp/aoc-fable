"""Shared input reader for the Day 8 reference implementations."""


def read_input(path):
    """The seed, the 1-based start and the length, from the puzzle's three lines."""
    fields = {}
    for line in open(path).read().splitlines():
        if ':' in line:
            key, value = line.split(':', 1)
            fields[key.strip()] = value.strip()
    return fields['Seed'], int(fields['Password start']), int(fields['Password length'])
