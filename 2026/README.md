# Advent of Code 2026

1. Paste the example into `inputs/dayNN.example.txt` and your input into `inputs/dayNN.txt`
2. Put the example answers into `expected` at the top of `dayNN.ts`
3. Fill in `part1` and `part2`, and return the answer
4. `npm run watch 1` reruns on every save. `npm run day 1` runs once.

The runner checks the example first (✅ / ❌), then prints the answers for your input with timings.

## When a puzzle needs more

- **Part 2 has its own example:** paste it into `inputs/dayNN.example2.txt`.
- **The example uses other numbers than the real puzzle** (grid size, step count): every part also gets `isExample` as its second argument: `part1(input: string, isExample: boolean)`.
- **Day 13 or later:** `npm run day 13` creates the files.

`inputs/` is gitignored, because Advent of Code asks you not to publish inputs or puzzle text.
