const MAX_ID = 99999;

// A random ID between 0 and 99999 that no item in the list uses yet.
export function randomId(items) {
  const usedIds = new Set(items.map((item) => item.id));
  let id;
  do {
    id = Math.floor(Math.random() * (MAX_ID + 1));
  } while (usedIds.has(id));
  return id;
}

// IDs typed by the user arrive as strings, so compare them as numbers.
export function findById(items, id) {
  return items.find((item) => item.id === Number(id));
}

export function removeById(items, id) {
  return items.filter((item) => item.id !== Number(id));
}

// True when any of the given values is missing or empty.
export function isMissing(...values) {
  return values.some((value) => value === undefined || value === '');
}

// A real calendar date written as yyyy-MM-dd (so 2027-02-30 is rejected).
export function isValidDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !isNaN(date) && date.toISOString().slice(0, 10) === text;
}

export function notFound(label, id) {
  return `ERROR: ${label} with ID ${id} does not exist`;
}

export function formatTrainee(trainee) {
  return `${trainee.id} ${trainee.firstName} ${trainee.lastName}`;
}

// The "header, one line per item, blank line, Total: n" layout used by the list commands.
export function formatList(title, lines) {
  return [`${title}:`, ...lines, '', `Total: ${lines.length}`].join('\n');
}
