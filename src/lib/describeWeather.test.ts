import { describe, expect, test } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  test('0 is Clear', () => {
    expect(describeWeather(0)).toBe('Clear');
  });

  test('rain codes give Rain', () => {
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(81)).toBe('Rain');
  });

  test('snow codes give Snow', () => {
    expect(describeWeather(73)).toBe('Snow');
    expect(describeWeather(86)).toBe('Snow');
  });

  test('an unknown code gives Unknown', () => {
    expect(describeWeather(42)).toBe('Unknown');
  });
});
