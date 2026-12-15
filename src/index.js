import promptSync from 'prompt-sync';
import chalk from 'chalk';
import { parseCommand } from './command-parser.js';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
import { handleExportCommand } from './exportCommands.js';

function runCommand(line) {
  const { command, subcommand, args } = parseCommand(line);

  switch (command) {
    case 'TRAINEE':
      return handleTraineeCommand(subcommand, args);

    case 'COURSE':
      return handleCourseCommand(subcommand, args);

    case 'EXPORT':
      return handleExportCommand(subcommand, args);

    default:
      return `ERROR: Invalid command ${command}`;
  }
}

function print(output) {
  if (output.startsWith('ERROR')) {
    console.log(chalk.red(output));
  } else {
    console.log(output);
  }
}

const prompt = promptSync({ sigint: true });
console.log(chalk.green('Welcome to School Management System!'));
console.log('Type QUIT or q to exit.');
while (true) {
  const line = prompt('> ').trim();

  if (line === '') continue;

  if (line === 'QUIT' || line === 'q') break;

  try {
    print(runCommand(line));
  } catch (error) {
    print(`ERROR: ${error.message}`);
  }
}
console.log(chalk.green('Goodbye! See you next time.'));
