const AUTH_STORAGE_KEYS = ['user', 'token'];


export function clearStoredAuthSession() {
  [localStorage, sessionStorage].forEach((storage) => {
    AUTH_STORAGE_KEYS.forEach((key) => storage.removeItem(key));
  });
}

