# Nonogram solver v1

[![Bounty](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Rank](https://make.fun/badge/nonogram-solver-01-run-20261202/sintajojoo/nonogram-solver-01-run-20261202/rank.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Reward](https://make.fun/badge/nonogram-solver-01-run-20261202/sintajojoo/nonogram-solver-01-run-20261202/reward.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)

Entry for the [make.fun bounty "Build the best nonogram solver, 2 December 2026"](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202).

## What it is

A single `main.ts` (Node 22, no dependencies) that solves ten nonogram puzzles per run: line solving with overlap/edge reasoning, probing (try a cell, propagate, backtrack on contradiction), and depth-first search over the remaining branching cells — all budgeted by puzzle size, never by the wall clock, so two executions write byte-identical answers.

## Result on the practice set (kit's official `grade-local`)

- **Score: 600,000** (10/10 instances answered, passed, ranked, prize-eligible)
- Instances i001–i006 solved exactly (1,000 points each); i007–i010 unsolved (0)
- ~8.2 s of the 60 s budget, L1 regrade reproduced byte for byte
- House baseline (line-guess 1.0.0): 200,000 — this entry is **3×** above it

## How to run

```sh
node main.ts   # reads /input/<id>/, writes /output/<id>/solution.txt
```
