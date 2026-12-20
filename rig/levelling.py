"""Deterministic illustrations for NOTES-when-compounding-levels-up.

Run: python3 rig/levelling.py
Standard library only; no agents, database, network, randomness or fitted data.
Units and assumptions are defined in the accompanying note. This is a separate
two-person model, not an extension of the v0 grid simulator or an empirical fit.
"""

import csv
import math
import sys


START = (10.0, 40.0)
ROUNDS = 20
TARGET = 100.0


def simulate(step):
    values = START
    minimum_gain = math.inf
    largest_gap_increase = -math.inf
    for t in range(ROUNDS):
        after = step(values, t)
        minimum_gain = min(minimum_gain, *(b - a for a, b in zip(values, after)))
        largest_gap_increase = max(
            largest_gap_increase,
            abs(after[1] - after[0]) - abs(values[1] - values[0]),
        )
        values = after
    return values, minimum_gain, largest_gap_increase


def common_target(values, q):
    return tuple(k + q * (TARGET - k) for k in values)


def main():
    cases = [
        ("equal_addition", lambda ks, t: tuple(k + 2 for k in ks)),
        ("proportional_growth", lambda ks, t: tuple(1.1 * k for k in ks)),
        ("concave_production", lambda ks, t: tuple(k + 0.5 * math.sqrt(k) for k in ks)),
        ("held_common_target", lambda ks, t: common_target(ks, 0.1)),
        ("unequal_access", lambda ks, t: tuple(
            k + q * (TARGET - k) for k, q in zip(ks, (0.01, 0.1)))),
        ("unequal_targets", lambda ks, t: tuple(
            k + 0.1 * (h - k) for k, h in zip(ks, (60.0, 100.0)))),
        ("fading_catchup", lambda ks, t: common_target(ks, 0.1 / 2**t)),
        # A supplier delivers the same face-value trajectory as the held arm.
        # The recipients' retained stock stays START; all gains are revocable.
        ("rented_common_target", lambda ks, t: common_target(ks, 0.1)),
    ]
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow([
        "case", "rounds", "low", "high", "gap", "ratio",
        "min_step_gain", "max_step_gap_increase",
        "low_after_supplier_withdrawal", "high_after_supplier_withdrawal",
    ])
    for name, step in cases:
        values, minimum_gain, largest_increase = simulate(step)
        low, high = values
        retained = START if name.startswith("rented_") else values
        writer.writerow([name, ROUNDS, *(
            f"{x:.6f}" for x in (
                low, high, abs(high - low), high / low,
                minimum_gain, largest_increase, *retained,
            )
        )])


if __name__ == "__main__":
    main()
