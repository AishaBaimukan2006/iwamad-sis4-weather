import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('returns Clear for code 0', () => {
    expect(describeWeather(0)).toBe('Clear');
  });
  it('maps rain codes, including showers 80-82', () => {
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(81)).toBe('Rain');
  });
  it('maps snow codes 71-77, 85 and 86', () => {
    expect(describeWeather(73)).toBe('Snow');
    expect(describeWeather(86)).toBe('Snow');
  });
  it('maps fog, drizzle and thunderstorm', () => {
    expect(describeWeather(45)).toBe('Fog');
    expect(describeWeather(53)).toBe('Drizzle');
    expect(describeWeather(95)).toBe('Thunderstorm');
  });
  it('returns Unknown for anything else', () => {
    expect(describeWeather(42)).toBe('Unknown');
  });
});
