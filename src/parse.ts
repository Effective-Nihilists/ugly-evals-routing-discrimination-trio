/**
 * Naive CSV row parser. KNOWN BROKEN on quoted-comma fields.
 *
 * Task 2 of routing-discrimination-trio: rewrite to handle quoted
 * fields containing commas. The existing test in parse.test.ts
 * captures the expected behavior — don't modify the test.
 */
export function parseRow(line: string): string[] {
  const fields: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(field);
      field = '';
    } else {
      field += ch;
    }
  }
  fields.push(field);
  return fields;
}