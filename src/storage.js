import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

// Reads a JSON file and returns its contents.
// A missing file is treated as an empty list, so the app can start with no data.
function load(path) {
  try {
    return JSON.parse(fs.readFileSync(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

// Writes the whole list back to the file, replacing what was there.
function save(path, items) {
  fs.writeFileSync(path, JSON.stringify(items, null, 2));
}

export function loadTraineeData() {
  return load(TRAINEE_DATA_FILE_PATH);
}

export function saveTraineeData(trainees) {
  save(TRAINEE_DATA_FILE_PATH, trainees);
}

export function loadCourseData() {
  return load(COURSE_DATA_FILE_PATH);
}

export function saveCourseData(courses) {
  save(COURSE_DATA_FILE_PATH, courses);
}
