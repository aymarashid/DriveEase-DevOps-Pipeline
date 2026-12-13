// Small helpers for reading and writing LocalStorage.
// Data is stored as JSON text, so we use JSON.stringify and JSON.parse.

export function loadData(key, defaultValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    // If storage is blocked or the data is broken, fall back to the default.
    return defaultValue;
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or disabled (e.g. private mode). The app still works without saving.
  }
}
