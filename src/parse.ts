export function parseRow(line: string): string[] {
  const fields: string[] = [];
  let i = 0;
  while (i < line.length) {
    if (line[i] === '"') {
      let j = i + 1;
      let value = '';
      while (j < line.length) {
        if (line[j] === '"') {
          if (j + 1 < line.length && line[j + 1] === '"') {
            value += '"';
            j += 2;
          } else {
            j++;
            break;
          }
        } else {
          value += line[j];
          j++;
        }
      }
      fields.push(value);
      i = j;
      if (i < line.length && line[i] === ',') i++;
    } else {
      let j = line.indexOf(',', i);
      if (j === -1) {
        fields.push(line.slice(i));
        break;
      }
      fields.push(line.slice(i, j));
      i = j + 1;
    }
  }
  return fields;
}
