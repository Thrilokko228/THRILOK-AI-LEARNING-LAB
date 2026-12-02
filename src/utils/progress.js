const STORAGE_KEY = "thrilok-ai-learning-lab-progress";

export function normalizeProgress(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === "string" && item.trim().length > 0))];
}

export function readProgress(storage = globalThis.localStorage) {
  try {
    if (!storage) return [];
    return normalizeProgress(JSON.parse(storage.getItem(STORAGE_KEY) || "[]"));
  } catch {
    return [];
  }
}

export function toggleProgress(current, topicName) {
  const items = normalizeProgress(current);
  if (items.includes(topicName)) return items.filter((item) => item !== topicName);
  return [...items, topicName];
}

export function getProgressSummary(completedTopics, totalTopics) {
  const completed = normalizeProgress(completedTopics).length;
  const total = Math.max(0, Number.isFinite(totalTopics) ? totalTopics : 0);
  return { completed, total, remaining: Math.max(0, total - completed), percent: total ? Math.round((completed / total) * 100) : 0 };
}
