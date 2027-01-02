export function filterProjects(list, stack) {
  if (!stack || stack === "all") {
    return list;
  }
  return list.filter((item) => item.stack === stack);
}

export function formatStackLabel(stack) {
  return stack.trim().toUpperCase();
}