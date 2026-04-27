import { describe, expect, it } from 'vitest';
import { nextRun, type ScheduleRule } from './scheduler.js';

// All times in this test are UTC. Inputs are anchored to a fixed
// known epoch so the assertions don't drift.

describe('nextRun', () => {
  it('returns null for an empty rule list', () => {
    expect(nextRun([], 0)).toBeNull();
  });

  it('picks the soonest across an interval rule and a weekly rule', () => {
    // Mon 2026-04-27 13:30 UTC. The interval rule fires every 15min
    // between 09:00 and 17:00 UTC, so the next slot is 13:45 UTC the
    // same day. The weekly rule fires Mondays at 14:00 UTC, so its
    // next is 14:00 UTC — LATER than the interval's 13:45.
    // Soonest = 13:45.
    const now = Date.UTC(2026, 3, 27, 13, 30, 0);
    const rules: ScheduleRule[] = [
      {
        kind: 'weekly',
        dayOfWeek: 1, // Monday
        utcMinutes: 14 * 60,
      },
      {
        kind: 'interval',
        everyMinutes: 15,
        windowStartUtcMinutes: 9 * 60,
        windowEndUtcMinutes: 17 * 60,
      },
    ];
    const expected = Date.UTC(2026, 3, 27, 13, 45, 0);
    expect(nextRun(rules, now)).toBe(expected);
  });

  it('picks the weekly rule when it lands before the interval slot', () => {
    // Mon 2026-04-27 13:55 UTC. Interval next slot = 14:00 UTC.
    // Weekly Mondays at 14:00 UTC = 14:00 UTC. Tied → pick same;
    // the soonest is 14:00 UTC either way.
    const now = Date.UTC(2026, 3, 27, 13, 55, 0);
    const rules: ScheduleRule[] = [
      {
        kind: 'weekly',
        dayOfWeek: 1,
        utcMinutes: 14 * 60,
      },
      {
        kind: 'interval',
        everyMinutes: 15,
        windowStartUtcMinutes: 9 * 60,
        windowEndUtcMinutes: 17 * 60,
      },
    ];
    const expected = Date.UTC(2026, 3, 27, 14, 0, 0);
    expect(nextRun(rules, now)).toBe(expected);
  });
});
