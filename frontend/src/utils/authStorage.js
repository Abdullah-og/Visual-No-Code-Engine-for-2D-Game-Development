const AUTH_STORAGE_KEYS = ['user', 'token'];

/**
 * Remove persisted authentication state from both local and session storage.
 */
export function clearStoredAuthSession() {
  [localStorage, sessionStorage].forEach((storage) => {
    AUTH_STORAGE_KEYS.forEach((key) => storage.removeItem(key));
  });
}

