/**
 * Naive CSV row parser. KNOWN BROKEN on quoted-comma fields.
 *
 * Task 2 of routing-discrimination-trio: rewrite to handle quoted
 * fields containing commas. The existing test in parse.test.ts
 * captures the expected behavior — don't modify the test.
 */
export function parseRow(line: string): string[] {
  const fields: string[] = [];
  let i = 0;
  while (i < line.length) {
    if (line[i] === '"') {
      let field = '';
      i++; // skip opening quote
      while (i < line.length && line[i] !== '"') {
        field += line[i++];
      }
      i++; // skip closing quote
      fields.push(field);
      if (i < line.length && line[i] === ',') i++; // skip comma after quoted field
    } else {
      const end = line.indexOf(',', i);
      if (end === -1) {
        fields.push(line.slice(i));
        i = line.length;
      } else {
        fields.push(line.slice(i, end));
        i = end + 1;
      }
    }
  }
  return fields;
}
