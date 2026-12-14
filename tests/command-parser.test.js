import { describe, expect, test } from 'vitest';
import { parseCommand } from '../src/command-parser.js';

describe('parseCommand', () => {
  test('splits command, subcommand and args', () => {
    expect(parseCommand('TRAINEE ADD John Doe')).toEqual({
      command: 'TRAINEE',
      subcommand: 'ADD',
      args: ['John', 'Doe'],
    });
  });

  test('keeps the original case, because commands are case sensitive', () => {
    expect(parseCommand('trainee add John Doe').command).toBe('trainee');
  });

  test('returns an empty args list for commands without parameters', () => {
    expect(parseCommand('COURSE GETALL').args).toEqual([]);
  });

  test('ignores surrounding spaces', () => {
    expect(parseCommand('  COURSE GET 7  ').args).toEqual(['7']);
  });

  test('handles empty input', () => {
    expect(parseCommand('')).toEqual({ command: '', subcommand: '', args: [] });
  });
});
