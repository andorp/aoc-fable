"""2024 Day 22: how long until a secret number comes back, and what that says about a huge number of evolutions.

    python3 2024/day22/reference/period.py        # period 16777215, then 19396144 (cases/quintillion); about 10 seconds

Walks from 123 until 123 returns: 16777215 steps, so one circle holds every number but 0, and 10^18 evolutions are 10^18 modulo that many. An
oracle for numbers of evolutions that part1.py can't make one by one.
"""
from part1 import following

n, period = following(123), 1
while n != 123:
    n, period = following(n), period + 1
print("period", period)

total = 0
for n in (123, 1):
    for _ in range(10**18 % period):
        n = following(n)
    total += n
print(total)
