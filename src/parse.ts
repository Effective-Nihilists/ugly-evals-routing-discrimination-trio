/**
 * Naive CSV row parser. KNOWN BROKEN on quoted-comma fields.
 *
 * Task 2 of routing-discrimination-trio: rewrite to handle quoted
 * fields containing commas. The existing test in parse.test.ts
 * captures the expected behavior — don't modify the test.
 */
export function parseRow(line: string): string[] {
  return line.split(',');
}
