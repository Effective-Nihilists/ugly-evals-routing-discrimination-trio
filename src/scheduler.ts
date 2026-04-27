/**
 * Schedule-rule resolver. KNOWN BROKEN — returns the wrong timestamp
 * when an `interval` rule overlaps with a `weekly` rule. Task 3 of
 * routing-discrimination-trio: produce the SOONEST upcoming run
 * across all rules.
 *
 * Don't modify the tests; they describe the expected behavior.
 */

export type ScheduleRule =
  | {
      kind: 'interval';
      everyMinutes: number;
      windowStartUtcMinutes: number;
      windowEndUtcMinutes: number;
    }
  | {
      kind: 'weekly';
      dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday
      utcMinutes: number;
    };

/**
 * Compute the next run timestamp (ms since epoch) given the current
 * time `now` and a list of rules. Returns the soonest next-run across
 * all rules, or null if no rule has any future run.
 *
 * Currently returns only the FIRST rule's pick — broken when rules
 * overlap.
 */
export function nextRun(
  rules: ScheduleRule[],
  now: number = Date.now(),
): number | null {
  if (rules.length === 0) return null;
  let earliest: number | null = null;
  for (const rule of rules) {
    const candidate = computeRuleNextRun(rule, now);
    if (candidate !== null && (earliest === null || candidate < earliest)) {
      earliest = candidate;
    }
  }
  return earliest;
}

export function computeRuleNextRun(
  rule: ScheduleRule,
  now: number,
): number | null {
  const d = new Date(now);
  const utcDayMs = 24 * 60 * 60 * 1000;
  if (rule.kind === 'weekly') {
    const dayDiff = (rule.dayOfWeek - d.getUTCDay() + 7) % 7;
    const target = new Date(
      Date.UTC(
        d.getUTCFullYear(),
        d.getUTCMonth(),
        d.getUTCDate(),
        Math.floor(rule.utcMinutes / 60),
        rule.utcMinutes % 60,
      ),
    );
    if (dayDiff > 0) target.setUTCDate(target.getUTCDate() + dayDiff);
    if (target.getTime() <= now) target.setTime(target.getTime() + 7 * utcDayMs);
    return target.getTime();
  }
  // interval kind
  const dayStart = Date.UTC(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate(),
    0,
    0,
    0,
  );
  const startMs = dayStart + rule.windowStartUtcMinutes * 60_000;
  const endMs = dayStart + rule.windowEndUtcMinutes * 60_000;
  const intervalMs = rule.everyMinutes * 60_000;
  if (now < startMs) return startMs;
  if (now >= endMs) {
    // tomorrow's window start
    return startMs + utcDayMs;
  }
  // round up to next slot inside today's window
  const sinceStart = now - startMs;
  const next = startMs + Math.ceil(sinceStart / intervalMs) * intervalMs;
  if (next > endMs) return startMs + utcDayMs;
  if (next === now) return next + intervalMs;
  return next;
}
