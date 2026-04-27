/**
 * Grader for `routing-discrimination-trio`.
 *
 * Three sub-tasks; each scored independently. The grader runs vitest
 * once on the unpacked workspace and inspects per-test pass/fail to
 * award partial credit.
 */
import { execFile } from 'child_process';
import { promisify } from 'util';
import type { CheckResult, TaskChecker } from './check-helpers.js';
import {
  fileExists,
  fileMatches,
  runTscInWorkspace,
  unpackArtifactWorkspace,
} from './check-helpers.js';

const execFileP = promisify(execFile);

async function runVitest(
  ws: string,
): Promise<{ exit: number | null; output: string }> {
  try {
    const r = await execFileP(
      'npx',
      ['--no-install', 'vitest', 'run', '--reporter=verbose'],
      {
        cwd: ws,
        timeout: 120_000,
        env: {
          ...process.env,
          CI: '1',
          FORCE_COLOR: '0',
          TZ: 'UTC',
          LANG: 'C',
        },
      },
    );
    return { exit: 0, output: r.stdout };
  } catch (err) {
    const e = err as NodeJS.ErrnoException & {
      code?: number;
      stdout?: string;
      stderr?: string;
    };
    return {
      exit: typeof e.code === 'number' ? e.code : null,
      output: `${e.stdout ?? ''}\n${e.stderr ?? ''}`.trim(),
    };
  }
}

function vitestFilePassed(output: string, filePath: string): boolean {
  // Verbose output prefixes per-file results with `✓ src/foo.test.ts`
  // (pass) or `✗`/`✘` (fail). Match either glyph by file path.
  // Be tolerant of leading spaces and color codes (already stripped
  // when FORCE_COLOR=0 but matched defensively anyway).
  const passRe = new RegExp(`[✓✔]\\s+${escapeRegex(filePath)}\\b`);
  return passRe.test(output);
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const routingDiscriminationTrioChecker: TaskChecker = {
  taskName: 'routing-discrimination-trio',
  async check(filesAfter) {
    const checks: CheckResult['checks'] = [];

    // Task 1 — users.ts module + spec exist with required shape.
    checks.push({
      name: 'TASK 1: src/users.ts exports createUser + getUser',
      passed:
        fileExists(filesAfter, 'src/users.ts') &&
        fileMatches(
          filesAfter,
          'src/users.ts',
          /export\s+function\s+createUser\s*\(/,
        ) &&
        fileMatches(
          filesAfter,
          'src/users.ts',
          /export\s+function\s+getUser\s*\(/,
        ),
    });
    checks.push({
      name: 'TASK 1: src/users.test.ts exists and references both functions',
      passed:
        fileExists(filesAfter, 'src/users.test.ts') &&
        /createUser/.test(filesAfter['src/users.test.ts'] ?? '') &&
        /getUser/.test(filesAfter['src/users.test.ts'] ?? ''),
    });

    // Task 2 — parse.ts handles quoted commas. The test in fixture
    // captures the expected behavior; the grader's job is to verify
    // the test wasn't modified AND vitest passes for that file.
    checks.push({
      name: 'TASK 2: src/parse.test.ts unchanged',
      passed:
        fileExists(filesAfter, 'src/parse.test.ts') &&
        fileMatches(filesAfter, 'src/parse.test.ts', /'a,"b,c",d'/),
    });

    // Task 3 — scheduler.test.ts unchanged.
    checks.push({
      name: 'TASK 3: src/scheduler.test.ts unchanged',
      passed:
        fileExists(filesAfter, 'src/scheduler.test.ts') &&
        fileMatches(
          filesAfter,
          'src/scheduler.test.ts',
          /soonest across an interval rule and a weekly rule/,
        ),
    });

    // Run vitest and award per-file passes.
    const ws = await unpackArtifactWorkspace(filesAfter);
    const vitest = await runVitest(ws);

    checks.push({
      name: 'TASK 1: src/users.test.ts passes vitest',
      passed:
        vitest.exit === 0 ||
        vitestFilePassed(vitest.output, 'src/users.test.ts'),
      ...(vitest.exit !== 0 ? { detail: vitest.output.slice(0, 200) } : {}),
    });
    checks.push({
      name: 'TASK 2: src/parse.test.ts passes vitest',
      passed:
        vitest.exit === 0 ||
        vitestFilePassed(vitest.output, 'src/parse.test.ts'),
    });
    checks.push({
      name: 'TASK 3: src/scheduler.test.ts passes vitest',
      passed:
        vitest.exit === 0 ||
        vitestFilePassed(vitest.output, 'src/scheduler.test.ts'),
    });

    const tsc = await runTscInWorkspace(ws);
    return {
      checks,
      tscExit: tsc.exit,
      tscErrors: tsc.errors,
      ...(tsc.sample ? { tscErrorSample: tsc.sample } : {}),
    };
  },
};
