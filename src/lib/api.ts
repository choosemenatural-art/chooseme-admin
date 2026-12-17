import axios from 'axios';
import { BACKEND_ORIGIN, USE_API_PROXY } from './apiBase';

export { normalizeApiBase, BACKEND_ORIGIN } from './apiBase';

/**
 * API root the admin calls as `${API_URL}/v1/...`: same-origin "/api" in
 * development (proxied by next.config.ts), the backend's /api otherwise.
 */
export const API_URL = USE_API_PROXY ? '/api' : `${BACKEND_ORIGIN}/api`;

// Render's free tier can take ~30-50s to wake. Every admin call uses the shared
// axios instance and imports this module, so one default covers them all.
axios.defaults.timeout = 60_000;

/** Clears the admin session and goes to the login page (once). */
export function endSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
  if (!window.location.pathname.startsWith('/admin-login')) {
    window.location.replace('/admin-login');
  }
}

// One place for expired/invalid sessions: a 401 on an authenticated call ends
// the session. The caller's promise is left pending while the page navigates
// away, so no page logs it as an error. Unauthenticated calls (the login form)
// still get their 401 to show "wrong password".
axios.interceptors.response.use(undefined, (error) => {
  const sentToken = !!error?.config?.headers?.Authorization;
  if (axios.isAxiosError(error) && error.response?.status === 401 && sentToken) {
    endSession();
    return new Promise(() => {});
  }
  return Promise.reject(error);
});
