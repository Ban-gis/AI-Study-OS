const STORAGE_KEY = "ai-study-os-v4";

function safeParse(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = safeParse(raw);

    // basic corruption guard
    if (!parsed || typeof parsed !== "object") {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    if (!state) return;

    const serialized = JSON.stringify(state);

    // extra safety: avoid storing invalid payloads
    if (serialized === "undefined") return;

    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // fail silently but safely
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage failures
  }
}

/**
 * Optional helper: resets only corrupted state
 */
export function resetIfCorrupt() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const parsed = safeParse(raw);

  if (!parsed || typeof parsed !== "object") {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  }

  return false;
}