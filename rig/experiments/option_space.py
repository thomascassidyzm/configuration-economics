"""Enumerate NOTES-ce-rig-v1-world-design §6.2; no agents or external data.

This is the design note's two-action miniature, not rig/world.py (v0).
Bread is a diagnostic possibility, not a third action in the design's cone.
"""
import json
from itertools import product


def step(state, action):
    stock, grain = state
    if action == 'forage':
        if stock < 2:
            return None
        stock, grain = stock - 2, grain + 2
    if stock >= 4:
        stock = min(6, stock + 2)
    return stock, grain


def continuations(initial, labels):
    paths = []
    for actions in product(labels, repeat=2):
        path = [initial]
        for action in actions:
            nxt = step(path[-1], action)
            if nxt is None:
                break
            path.append(nxt)
        else:
            paths.append(tuple(path))
    return paths


def terminal_demands(paths):
    # q grain held at end, plus optional demand for a regenerating stock.
    return {(q, r) for q in range(5) for r in range(2)
            if any(p[-1][1] >= q and (not r or p[-1][0] >= 4)
                   for p in paths)}


def main():
    rows = {}
    for first in ('rest', 'forage'):
        initial = step((5, 0), first)
        paths = continuations(initial, ['rest', 'forage'])
        duplicated = continuations(initial, ['rest'] * 100 + ['forage'])
        rows[first] = {
            'after_first': initial,
            'cone': sorted({s for p in paths for s in p}),
            'terminal_demands': len(terminal_demands(paths)),
            'feasible_labelled_paths': len(paths),
            'with_100_rest_labels': len(duplicated),
            'distinct_paths': len(set(paths)),
            'distinct_paths_after_relabelling': len(set(duplicated)),
            'terminal_demands_after_relabelling': len(terminal_demands(duplicated)),
        }
    print(json.dumps(rows, indent=2))
    rest = continuations(step((5, 0), 'rest'), ['rest', 'forage'])
    forage = continuations(step((5, 0), 'forage'), ['rest', 'forage'])
    print('Terminal demand inclusion:', terminal_demands(forage) < terminal_demands(rest))
    print('Early grain demand >= 2:',
          {a: step((5, 0), a)[1] >= 2 for a in ('rest', 'forage')})
    print('Keep regeneration after next forage, matched grain=2:',
          {str(s): step(s, 'forage')[0] >= 4 for s in [(6, 2), (3, 2)]})


if __name__ == '__main__':
    main()
