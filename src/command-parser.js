export function parseCommand(userInput) {
  const parts = userInput.trim().split(' ');

  const command = parts[0];
  const subCommand = parts[1];
  const parameters = parts.slice(2);

  if (command === 'QUIT' || command === 'q') {
    return { command };
  }

  if (command !== 'TRAINEE' && command !== 'COURSE') {
    throw new Error('Invalid command');
  }

  if (!subCommand) {
    throw new Error('Missing subcommand');
  }

  return {
    command,
    subCommand,
    parameters,
  };
}