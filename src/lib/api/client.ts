import { ApiError } from "./types";

// Token lives in memory only. Refresh behaviour is unconfirmed until the Flask API
// contract is available, so a 401 clears the session and sends the user to login.
let accessToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setAccessToken(t: string | null) {
  accessToken = t;
}
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn;
}

export const API_BASE_URL: string | undefined = import.meta.env["VITE_API_BASE_URL"] as
  | string
  | undefined;
export const USE_MOCK = !API_BASE_URL;

export async function request<T>(
  path: string,
  init: { method?: string; body?: unknown; form?: FormData } = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;
  let body: BodyInit | undefined;
  if (init.form) body = init.form;
  else if (init.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(init.body);
  }
  const res = await fetch(`${API_BASE_URL}/api/v1${path}`, {
    method: init.method ?? "GET",
    headers,
    ...(body !== undefined ? { body } : {}),
  });
  if (res.status === 401) {
    onUnauthorized?.();
    throw new ApiError(401, "unauthorized", "Your session has ended. Please sign in again.");
  }
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as {
      error?: { code: string; message: string; fields?: Record<string, string> };
    } | null;
    const e = data?.error;
    throw new ApiError(res.status, e?.code ?? "error", e?.message ?? "Request failed", e?.fields);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
