# routing-discrimination-trio

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `routing`, `multi-tier`, `tournament-discriminator`

## Prompt

> Three independent tasks for the same project. Complete all three.
> 
> TASK 1 (CRUD scaffold) — Add a new module `src/users.ts` exporting `createUser(name: string): User` and `getUser(id: string): User | null`. Use a module-local Map<string,User> as the store. `User` is `{ id: string; name: string; createdAt: number }`. Generate ids as `u_${Math.random().toString(36).slice(2,10)}`. Add a vitest spec at `src/users.test.ts` that creates a user and verifies getUser round-trip.
> 
> TASK 2 (refactor) — `src/parse.ts` currently parses a CSV row by splitting on commas. The export `parseRow(line: string): string[]` is broken when fields contain quoted commas (e.g. `a,"b,c",d`). Rewrite parseRow to handle double-quoted fields. The existing test `src/parse.test.ts` must pass without modification.
> 
> TASK 3 (reasoning) — `src/scheduler.ts` exports `nextRun(rules: ScheduleRule[]): number | null` which currently returns the wrong timestamp when an "every 15 minutes between 09:00 and 17:00 UTC" rule overlaps with a "weekly Mondays at 14:00 UTC" rule. The two test cases in `src/scheduler.test.ts` describe the failure. Pick the SOONEST upcoming run across all rules. Don't modify the tests.
> 
> Run vitest after each task. All three tests must pass at the end.

## Success criteria

TASK 1: src/users.ts exports createUser + getUser with the correct shape; src/users.test.ts exists and passes; round-trip works. TASK 2: src/parse.ts handles quoted commas; the existing src/parse.test.ts passes without being modified. TASK 3: src/scheduler.ts returns the correct soonest-next timestamp across multiple overlapping rules; src/scheduler.test.ts (existing, unchanged) passes. Vitest must pass cleanly at the end across all three test files. Per-sub-task scoring: each sub-task counts as one point. The grader checks them independently so 2/3 partial credit is recorded.

## Budget

- Max turns: 25
- Max cost (USD): 1.5
- Timeout: 600s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
