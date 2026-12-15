import { loadCourseData, saveCourseData, loadTraineeData } from './storage.js';

import {
  randomId,
  findById,
  removeById,
  isMissing,
  isValidDate,
  notFound,
  formatTrainee,
  formatList,
} from './utils.js';

export const MAX_PARTICIPANTS = 20;
export const MAX_COURSES_PER_TRAINEE = 5;

const INVALID_DATE = 'ERROR: Invalid start date. Must be in yyyy-MM-dd format';

function formatCourse(course) {
  return `${course.id} ${course.name} ${course.startDate}`;
}

export function getJoinError(course, trainee, allCourses) {
  if (course.participants.includes(trainee.id)) {
    return 'ERROR: The Trainee has already joined this course';
  }

  if (course.participants.length >= MAX_PARTICIPANTS) {
    return 'ERROR: The course is full.';
  }

  const joined = allCourses.filter((c) => c.participants.includes(trainee.id));

  if (joined.length >= MAX_COURSES_PER_TRAINEE) {
    return 'ERROR: A trainee is not allowed to join more than 5 courses.';
  }
}

export function getLeaveError(course, trainee) {
  if (!course.participants.includes(trainee.id)) {
    return 'ERROR: The Trainee did not join the course';
  }
}

function findCourseAndTrainee(courseId, traineeId) {
  if (isMissing(courseId, traineeId)) {
    return {
      error: 'ERROR: Must provide course ID and trainee ID',
    };
  }

  const courses = loadCourseData();
  const course = findById(courses, courseId);

  if (!course) {
    return { error: notFound('Course', courseId) };
  }

  const trainee = findById(loadTraineeData(), traineeId);

  if (!trainee) {
    return { error: notFound('Trainee', traineeId) };
  }

  return { courses, course, trainee };
}

function addCourse(name, startDate) {
  if (isMissing(name, startDate)) {
    return 'ERROR: Must provide course name and start date';
  }

  if (!isValidDate(startDate)) return INVALID_DATE;

  const courses = loadCourseData();

  const course = {
    id: randomId(courses),
    name,
    startDate,
    participants: [],
  };

  courses.push(course);
  saveCourseData(courses);

  return `CREATED: ${formatCourse(course)}`;
}

function updateCourse(id, name, startDate) {
  if (isMissing(id, name, startDate)) {
    return 'ERROR: Must provide ID, name and start date.';
  }

  const courses = loadCourseData();
  const course = findById(courses, id);

  if (!course) return notFound('Course', id);
  if (!isValidDate(startDate)) return INVALID_DATE;

  course.name = name;
  course.startDate = startDate;

  saveCourseData(courses);

  return `UPDATED: ${formatCourse(course)}`;
}

function deleteCourse(id) {
  const courses = loadCourseData();
  const course = findById(courses, id);

  if (!course) return notFound('Course', id);

  saveCourseData(removeById(courses, id));

  return `DELETED: ${course.id} ${course.name}`;
}

function joinCourse(courseId, traineeId) {
  const { error, courses, course, trainee } = findCourseAndTrainee(
    courseId,
    traineeId
  );

  if (error) return error;

  const joinError = getJoinError(course, trainee, courses);

  if (joinError) return joinError;

  course.participants.push(trainee.id);
  saveCourseData(courses);

  return `${trainee.firstName} ${trainee.lastName} Joined ${course.name}`;
}

function leaveCourse(courseId, traineeId) {
  const { error, courses, course, trainee } = findCourseAndTrainee(
    courseId,
    traineeId
  );

  if (error) return error;

  const leaveError = getLeaveError(course, trainee);

  if (leaveError) return leaveError;

  course.participants = course.participants.filter((p) => p !== trainee.id);

  saveCourseData(courses);

  return `${trainee.firstName} ${trainee.lastName} Left ${course.name}`;
}

function getCourse(id) {
  const course = findById(loadCourseData(), id);

  if (!course) return notFound('Course', id);

  const trainees = loadTraineeData();

  const participantLines = course.participants
    .map((traineeId) => findById(trainees, traineeId))
    .filter(Boolean)
    .map((trainee) => `- ${formatTrainee(trainee)}`);

  return [
    formatCourse(course),
    `Participants (${participantLines.length}):`,
    ...participantLines,
  ].join('\n');
}

function getAllCourses() {
  const lines = loadCourseData()
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .map((course) => {
      const count = course.participants.length;
      const full = count >= MAX_PARTICIPANTS ? ' FULL' : '';

      return `${formatCourse(course)} ${count}${full}`;
    });

  return formatList('Courses', lines);
}

export function handleCourseCommand(subcommand, args) {
  switch (subcommand) {
    case 'ADD':
      return addCourse(...args);

    case 'UPDATE':
      return updateCourse(...args);

    case 'DELETE':
      return deleteCourse(...args);

    case 'JOIN':
      return joinCourse(...args);

    case 'LEAVE':
      return leaveCourse(...args);

    case 'GET':
      return getCourse(...args);

    case 'GETALL':
      return getAllCourses();

    default:
      return `ERROR: Invalid command COURSE ${subcommand}`.trimEnd();
  }
}
