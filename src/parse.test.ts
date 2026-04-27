import { describe, expect, it } from 'vitest';
import { parseRow } from './parse.js';

describe('parseRow', () => {
  it('handles plain comma-separated fields', () => {
    expect(parseRow('a,b,c')).toEqual(['a', 'b', 'c']);
  });

  it('handles a quoted comma inside a field', () => {
    expect(parseRow('a,"b,c",d')).toEqual(['a', 'b,c', 'd']);
  });

  it('handles two quoted-comma fields in a row', () => {
    expect(parseRow('"x,y","z,q",end')).toEqual(['x,y', 'z,q', 'end']);
  });

  it('handles a quoted field with no internal comma', () => {
    expect(parseRow('"a","b","c"')).toEqual(['a', 'b', 'c']);
  });

  it('handles trailing fields after a quoted-comma field', () => {
    expect(parseRow('one,two,"three,four",five,six')).toEqual([
      'one',
      'two',
      'three,four',
      'five',
      'six',
    ]);
  });
});
