import fs from 'node:fs';

const traineeFile = './data/trainees.json';
const courseFile = './data/courses.json';

export function loadTraineeData() {
  const data = fs.readFileSync(traineeFile, 'utf8');
  return JSON.parse(data);
}

export function saveTraineeData(trainees) {
  fs.writeFileSync(traineeFile, JSON.stringify(trainees, null, 2));
}

export function loadCourseData() {
  const data = fs.readFileSync(courseFile, 'utf8');
  return JSON.parse(data);
}

export function saveCourseData(courses) {
  fs.writeFileSync(courseFile, JSON.stringify(courses, null, 2));
}