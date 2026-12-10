import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Oslo'], 'Almaty')).toEqual(['Almaty', 'Oslo']);
  });
  it('does not duplicate a city, ignoring case', () => {
    expect(addRecent(['Oslo', 'Almaty'], 'almaty')).toEqual(['almaty', 'Oslo']);
  });
  it('keeps at most five cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });
  it('does not change the list it was given', () => {
    const list = ['Oslo'];
    addRecent(list, 'Kyoto');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes a city, ignoring case', () => {
    expect(removeRecent(['Almaty', 'Oslo'], 'ALMATY')).toEqual(['Oslo']);
  });
});
