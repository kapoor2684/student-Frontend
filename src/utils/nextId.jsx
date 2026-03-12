export function nextId(students) {
  if (!students.length) return 1;
  return Math.max(...students.map((s) => s.id)) + 1;
}