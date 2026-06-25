const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000').replace(/\/$/, '');
const WS_URL = import.meta.env.VITE_WEBSOCKET_URL || `${BACKEND_URL.replace(/^http/, 'ws')}/ws/live`;

export { BACKEND_URL, WS_URL };
