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
