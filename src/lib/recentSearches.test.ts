import { describe, expect, test } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  test('puts the new city first', () => {
    expect(addRecent(['Astana'], 'Almaty')).toEqual(['Almaty', 'Astana']);
  });

  test('does not keep duplicates, ignoring case', () => {
    expect(addRecent(['Almaty', 'Astana'], 'almaty')).toEqual(['almaty', 'Astana']);
  });

  test('keeps at most five cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });
});

describe('removeRecent', () => {
  test('removes the city, ignoring case', () => {
    expect(removeRecent(['Almaty', 'Astana'], 'ALMATY')).toEqual(['Astana']);
  });
});
