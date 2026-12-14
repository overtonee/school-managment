import { describe, expect, test } from 'vitest';
import {
  randomId,
  findById,
  isMissing,
  isValidDate,
  formatList,
} from '../src/utils.js';

describe('randomId', () => {
  test('returns a whole number between 0 and 99999', () => {
    const id = randomId([]);
    expect(Number.isInteger(id)).toBe(true);
    expect(id).toBeGreaterThanOrEqual(0);
    expect(id).toBeLessThanOrEqual(99999);
  });

  test('never returns an ID that is already used', () => {
    const items = Array.from({ length: 99999 }, (_, i) => ({ id: i }));
    expect(randomId(items)).toBe(99999);
  });
});

describe('findById', () => {
  test('finds an item when the ID is given as text', () => {
    expect(findById([{ id: 42, name: 'JS' }], '42')).toEqual({
      id: 42,
      name: 'JS',
    });
  });

  test('returns undefined for an unknown ID', () => {
    expect(findById([{ id: 42 }], '7')).toBeUndefined();
  });
});

describe('isMissing', () => {
  test('is true when a value is missing or empty', () => {
    expect(isMissing('John', undefined)).toBe(true);
    expect(isMissing('John', '')).toBe(true);
  });

  test('is false when every value is given', () => {
    expect(isMissing('John', 'Doe')).toBe(false);
  });
});

describe('isValidDate', () => {
  test('accepts yyyy-MM-dd dates', () => {
    expect(isValidDate('2027-02-01')).toBe(true);
  });

  test('rejects other formats and impossible dates', () => {
    expect(isValidDate('01-02-2027')).toBe(false);
    expect(isValidDate('2027-2-1')).toBe(false);
    expect(isValidDate('2027-02-30')).toBe(false);
    expect(isValidDate('2027-13-01')).toBe(false);
  });
});

describe('formatList', () => {
  test('adds a title, a blank line and the total', () => {
    expect(formatList('Trainees', ['1 John Doe'])).toBe(
      'Trainees:\n1 John Doe\n\nTotal: 1'
    );
  });
});
