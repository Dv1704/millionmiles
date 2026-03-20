const TOKEN_KEY = 'token';
const REMEMBER_KEY = 'rememberToken';

export function getAuthToken() {
  if (typeof window === 'undefined') return null;

  // Prefer token stored in localStorage (remember me), otherwise fallback to sessionStorage.
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null;
}

export function setAuthToken(token, remember = false) {
  if (typeof window === 'undefined') return;

  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
    sessionStorage.removeItem(TOKEN_KEY);
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function clearAuthToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

export async function fetchWithAuth(input, init = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(init.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(input, { ...init, headers });
  return res;
}
