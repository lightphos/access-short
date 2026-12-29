const STORAGE_KEY = 'access-short:user';

function getStore() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
  return null;
}

export function saveUser(user) {
  if (!user || typeof user.username !== 'string' || !user.username.trim()) {
    return false;
  }

  const store = getStore();
  if (!store) return false;

  const payload = {
    id: user.id ?? null,
    username: user.username,
  };

  try {
    store.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function getUser() {
  const store = getStore();
  if (!store) return null;

  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed.username !== 'string' ||
      !parsed.username.trim()
    ) {
      return null;
    }

    return {
      id: parsed.id ?? null,
      username: parsed.username,
    };
  } catch {
    return null;
  }
}

export function clearUser() {
  const store = getStore();
  if (!store) return;

  try {
    store.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
