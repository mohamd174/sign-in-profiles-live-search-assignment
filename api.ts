import type { AuthResponse, User } from "./types";
const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
let accessToken: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
export function setAccessToken(token: string | null) { accessToken = token; }
export function getAccessToken() { return accessToken; }
export async function apiRequest<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const response = await fetch(`${API_BASE}${path}`, { ...init, headers, credentials: "include" });
  if (response.status === 401 && retry && !path.startsWith("/api/auth/")) {
    const token = await refreshAccessToken();
    if (token) return apiRequest<T>(path, init, false);
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const message = payload?.message;
    throw new Error(Array.isArray(message) ? message.join(", ") : message || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
export async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_BASE}/api/auth/refresh`, { method: "POST", credentials: "include" });
        if (!response.ok) { setAccessToken(null); return null; }
        const data = await response.json() as { accessToken: string };
        setAccessToken(data.accessToken); return data.accessToken;
      } catch { setAccessToken(null); return null; }
      finally { refreshPromise = null; }
    })();
  }
  return refreshPromise;
}
export async function fetchMe(): Promise<User> { return apiRequest<User>("/api/users/me"); }
export type { AuthResponse, User };
