// One axios instance. The token lives in localStorage and is attached to every request.
import axios from "axios";

export const TOKEN_KEY = "helpify_token";

// Empty in development (Vite proxy). In production it is the API origin, e.g. https://helpify-api.onrender.com
export const API_ORIGIN = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// Locally stored provider documents come back as "/uploads/..." and must point at the API, not the frontend.
export const fileUrl = (url) => (url?.startsWith("/") ? `${API_ORIGIN}${url}` : url);

const api = axios.create({ baseURL: `${API_ORIGIN}/api` });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turns any failed request into a readable message from the API ({ success:false, message }).
export const errMsg = (err) =>
  err?.response?.data?.message ||
  (err?.request ? "Cannot reach the server. Is it running?" : err?.message) ||
  "Something went wrong";

// A new key per attempt; the same key must be re-sent when retrying the same payment.
export const newKey = (prefix) => `${prefix}-${crypto.randomUUID()}`;

export default api;
