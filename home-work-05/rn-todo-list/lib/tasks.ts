export const MAX_LENGTH = 120;

export function statsFor(tasks: { isCompleted: boolean }[]) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.isCompleted).length;
  return {
    total,
    completed,
    active: total - completed,
    percentage: total ? Math.round((completed / total) * 100) : 0,
  };
}
