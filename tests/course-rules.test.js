import { describe, expect, test } from 'vitest';
import { getJoinError, getLeaveError } from '../src/courseCommands.js';

const trainee = { id: 1, firstName: 'John', lastName: 'Doe' };

function course(id, participants) {
  return { id, name: `Course ${id}`, startDate: '2027-01-01', participants };
}

describe('getJoinError', () => {
  test('allows a trainee to join a course with space', () => {
    const c = course(10, []);
    expect(getJoinError(c, trainee, [c])).toBeUndefined();
  });

  test('refuses a trainee who already joined', () => {
    const c = course(10, [1]);
    expect(getJoinError(c, trainee, [c])).toBe(
      'ERROR: The Trainee has already joined this course'
    );
  });

  test('refuses when the course has 20 participants', () => {
    const c = course(
      10,
      Array.from({ length: 20 }, (_, i) => 100 + i)
    );
    expect(getJoinError(c, trainee, [c])).toBe('ERROR: The course is full.');
  });

  test('refuses a trainee who is already in 5 courses', () => {
    const joined = [1, 2, 3, 4, 5].map((id) => course(id, [1]));
    const c = course(10, []);
    expect(getJoinError(c, trainee, [...joined, c])).toBe(
      'ERROR: A trainee is not allowed to join more than 5 courses.'
    );
  });
});

describe('getLeaveError', () => {
  test('refuses a trainee who is not in the course', () => {
    expect(getLeaveError(course(10, []), trainee)).toBe(
      'ERROR: The Trainee did not join the course'
    );
  });

  test('allows a participant to leave', () => {
    expect(getLeaveError(course(10, [1]), trainee)).toBeUndefined();
  });
});
