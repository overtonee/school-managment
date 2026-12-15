import fs from 'node:fs';
import { loadTraineeData, loadCourseData } from './storage.js';
import { isMissing, findById } from './utils.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function traineeRows(trainees) {
  return trainees
    .map(
      (t) =>
        `<tr><td>${t.id}</td><td>${escapeHtml(t.firstName)}</td><td>${escapeHtml(t.lastName)}</td></tr>`
    )
    .join('\n');
}

function courseRows(courses, trainees) {
  return courses
    .map((course) => {
      const names = course.participants
        .map((id) => findById(trainees, id))
        .filter(Boolean)
        .map((t) => escapeHtml(`${t.firstName} ${t.lastName}`))
        .join(', ');

      return `<tr><td>${course.id}</td><td>${escapeHtml(course.name)}</td><td>${course.startDate}</td><td>${course.participants.length}</td><td>${names || '-'}</td></tr>`;
    })
    .join('\n');
}

export function buildReportHtml(trainees, courses) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>School report</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 2rem auto; max-width: 900px; color: #222; }
  h1 { margin-bottom: 0.25rem; }
  table { border-collapse: collapse; width: 100%; margin-bottom: 2rem; }
  th, td { border-bottom: 1px solid #ddd; padding: 0.5rem; text-align: left; }
  th { background: #f4f4f4; }
</style>
</head>
<body>
<h1>School report</h1>
<p>Generated ${new Date().toISOString().slice(0, 10)}</p>

<h2>Trainees (${trainees.length})</h2>
<table>
<tr><th>ID</th><th>First name</th><th>Last name</th></tr>
${traineeRows(trainees)}
</table>

<h2>Courses (${courses.length})</h2>
<table>
<tr><th>ID</th><th>Name</th><th>Start date</th><th>Participants</th><th>Names</th></tr>
${courseRows(courses, trainees)}
</table>
</body>
</html>
`;
}

function exportHtml(fileName) {
  if (isMissing(fileName)) return 'ERROR: Must provide a file name';

  fs.writeFileSync(
    fileName,
    buildReportHtml(loadTraineeData(), loadCourseData())
  );

  return `SAVED ${fileName}`;
}

export function handleExportCommand(subcommand, args) {
  if (subcommand === 'HTML') return exportHtml(...args);

  return `ERROR: Invalid command EXPORT ${subcommand}`.trimEnd();
}
