import {
  loadTraineeData,
  saveTraineeData,
  loadCourseData,
  saveCourseData,
} from './storage.js';
import {
  randomId,
  findById,
  removeById,
  isMissing,
  notFound,
  formatTrainee,
  formatList,
} from './utils.js';

function addTrainee(firstName, lastName) {
  if (isMissing(firstName, lastName)) {
    return 'ERROR: Must provide first and last name';
  }
  const trainees = loadTraineeData();
  const trainee = { id: randomId(trainees), firstName, lastName };
  trainees.push(trainee);
  saveTraineeData(trainees);
  return `CREATED: ${formatTrainee(trainee)}`;
}

function updateTrainee(id, firstName, lastName) {
  if (isMissing(id, firstName, lastName)) {
    return 'ERROR: Must provide ID, first name and last name';
  }
  const trainees = loadTraineeData();
  const trainee = findById(trainees, id);
  if (!trainee) return notFound('Trainee', id);

  trainee.firstName = firstName;
  trainee.lastName = lastName;
  saveTraineeData(trainees);
  return `UPDATED: ${formatTrainee(trainee)}`;
}

function deleteTrainee(id) {
  const trainees = loadTraineeData();
  const trainee = findById(trainees, id);
  if (!trainee) return notFound('Trainee', id);

  saveTraineeData(removeById(trainees, id));

  // Keep courses consistent: a deleted trainee can't stay a participant.
  const courses = loadCourseData();
  for (const course of courses) {
    course.participants = course.participants.filter((p) => p !== trainee.id);
  }
  saveCourseData(courses);

  return `DELETED: ${formatTrainee(trainee)}`;
}

function getTrainee(id) {
  const trainee = findById(loadTraineeData(), id);
  if (!trainee) return notFound('Trainee', id);

  const courseNames = loadCourseData()
    .filter((course) => course.participants.includes(trainee.id))
    .map((course) => course.name);

  const courses = courseNames.length > 0 ? courseNames.join(', ') : 'None';
  return `${formatTrainee(trainee)}\nCourses: ${courses}`;
}

function getAllTrainees() {
  const lines = loadTraineeData()
    .sort((a, b) => a.lastName.localeCompare(b.lastName))
    .map(formatTrainee);
  return formatList('Trainees', lines);
}

// Case-insensitive, partial match on first or last name.
export function searchTrainees(trainees, query) {
  const needle = query.toLowerCase();
  return trainees.filter(
    (t) =>
      t.firstName.toLowerCase().includes(needle) ||
      t.lastName.toLowerCase().includes(needle)
  );
}

function searchTraineesCommand(query) {
  if (isMissing(query)) return 'ERROR: Must provide a query';
  const lines = searchTrainees(loadTraineeData(), query).map(formatTrainee);
  return formatList('Results', lines);
}

export function handleTraineeCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      return addTrainee(...args);
    case 'UPDATE':
      return updateTrainee(...args);
    case 'DELETE':
      return deleteTrainee(...args);
    case 'GET':
      return getTrainee(...args);
    case 'GETALL':
      return getAllTrainees();
    case 'SEARCH':
      return searchTraineesCommand(...args);
    default:
      return `ERROR: Invalid command TRAINEE ${subcommand}`.trimEnd();
  }
}
