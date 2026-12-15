import { describe, expect, test } from 'vitest';
import { searchTrainees } from '../src/traineeCommands.js';

const trainees = [
  { id: 1, firstName: 'John', lastName: 'Doe' },
  { id: 2, firstName: 'Jane', lastName: 'Smith' },
  { id: 3, firstName: 'Ali', lastName: 'Johnson' },
];

describe('searchTrainees', () => {
  test('matches part of a first or last name, ignoring case', () => {
    expect(searchTrainees(trainees, 'JOHN').map((t) => t.id)).toEqual([1, 3]);
  });

  test('returns an empty list when nothing matches', () => {
    expect(searchTrainees(trainees, 'zzz')).toEqual([]);
  });
});
