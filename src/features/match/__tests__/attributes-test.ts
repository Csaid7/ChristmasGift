import { parseAttributes } from '../attributes';

const tee = { category: 'top', type: 'tee', color: 'white', pattern: 'solid', style: 'casual' };

describe('parseAttributes', () => {
  it('accepts pieces described with our own words', () => {
    expect(parseAttributes([tee])).toEqual([tee]);
    expect(parseAttributes([])).toEqual([]);
  });

  it('accepts null for anything the analyzer could not tell, except the category', () => {
    const vague = { category: 'top', type: null, color: null, pattern: null, style: null };
    expect(parseAttributes([vague])).toEqual([vague]);
    expect(() => parseAttributes([{ ...tee, category: null }])).toThrow();
  });

  it('drops extra fields', () => {
    expect(parseAttributes([{ ...tee, brand: 'Unknown' }])).toEqual([tee]);
  });

  it.each([
    ['nothing', undefined],
    ['text', 'a white tee'],
    ['an object instead of a list', { pieces: [tee] }],
    ['a list of non-objects', [null]],
    ['an unknown category', [{ ...tee, category: 'hat' }]],
    ['an unknown color', [{ ...tee, color: 'teal' }]],
    ['an unknown pattern', [{ ...tee, pattern: 'zebra' }]],
    ['an unknown style', [{ ...tee, style: 'grunge' }]],
    ['a type from another category', [{ ...tee, type: 'jeans' }]],
    ['a name inherited from Object', [{ ...tee, category: 'constructor' }]],
    ['a missing field', [{ category: 'top', type: 'tee', color: 'white', pattern: 'solid' }]],
    ['one bad piece among good ones', [tee, { ...tee, color: 'teal' }]],
  ])('rejects %s', (_description, data) => {
    expect(() => parseAttributes(data)).toThrow();
  });
});
