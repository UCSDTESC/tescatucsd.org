// Reading and writing the browser's storage (localStorage or sessionStorage) as JSON.
// Storage can be blocked (private windows, strict settings), and then even touching it throws an error.
// That is why the storage is passed as a function (`() => sessionStorage`): it is only touched inside the try.

/** Reads a saved value. Returns `fallback` if nothing is saved or the storage is blocked. */
export function loadJson<T>(store: () => Storage, key: string, fallback: T): T {
  try {
    const raw = store().getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Saves a value. If the storage is blocked, nothing is saved and nothing breaks. */
export function saveJson(store: () => Storage, key: string, value: unknown) {
  try {
    store().setItem(key, JSON.stringify(value));
  } catch {
    /* not saved: fine */
  }
}
