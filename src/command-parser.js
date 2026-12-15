// Splits a line like "TRAINEE ADD John Doe" into its parts:
// { command: 'TRAINEE', subcommand: 'ADD', args: ['John', 'Doe'] }
//
// Commands are case sensitive and parameters never contain spaces,
// so splitting on whitespace is enough.
export function parseCommand(userInput) {
  const words = (userInput ?? '').trim().split(/\s+/).filter(Boolean);
  const [command = '', subcommand = '', ...args] = words;
  return { command, subcommand, args };
}
