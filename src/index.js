import promptSync from 'prompt-sync';
import chalk from 'chalk';
import { parseCommand } from './command-parser.js';

const prompt = promptSync({ sigint: true });

console.log(chalk.green('Welcome to School Management System!'));
console.log('Type QUIT or q to exit.');

while (true) {
  const userInput = prompt('> ');

  try {
    const { command, subCommand, parameters } = parseCommand(userInput);

    if (command === 'QUIT' || command === 'q') {
      console.log(chalk.green('Goodbye!'));
      break;
    }

    if (command === 'TRAINEE') {
      console.log('Trainee command:', subCommand, parameters);
    } else if (command === 'COURSE') {
      console.log('Course command:', subCommand, parameters);
    }
  } catch (error) {
    console.log(chalk.red(error.message));
  }
}