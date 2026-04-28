/**
 * Naive CSV row parser. KNOWN BROKEN on quoted-comma fields.
 *
 * Task 2 of routing-discrimination-trio: rewrite to handle quoted
 * fields containing commas. The existing test in parse.test.ts
 * captures the expected behavior — don't modify the test.
 */
export function parseRow(line: string): string[] {
  const result: string[] = [];
  let i = 0;
  while (i < line.length) {
    let field = '';
    if (line[i] === '"') {
      i++;
      while (i < line.length && line[i] !== '"') {
        field += line[i];
        i++;
      }
      i++;
    } else {
      while (i < line.length && line[i] !== ',') {
        field += line[i];
        i++;
      }
    }
    result.push(field);
    if (i < line.length && line[i] === ',') {
      i++;
    }
  }
  return result;
}
