import { z } from "zod";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export class ApiError extends Error {
  code: string;
  status: number;
  fields?: Record<string, string[]>;

  constructor({ code, message, status, fields }: { code: string; message: string; status: number; fields?: Record<string, string[]> }) {
    super(message);
    this.code = code;
    this.status = status;
    this.fields = fields;
    this.name = "ApiError";
  }
}

const normalizeError = async (response: Response): Promise<ApiError> => {
  let body: { code?: string; message?: string; fields?: Record<string, string[]> };
  try {
    body = await response.json();
  } catch {
    body = { message: response.statusText };
  }
  return new ApiError({
    code: body.code || "INTERNAL",
    message: body.message || `Request failed with status ${response.status}`,
    status: response.status,
    fields: body.fields,
  });
};

export async function apiClient<T>(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${input.toString().startsWith("/") ? "" : "/"}${input}`, {
    ...init,
    headers: {
      ...init?.headers,
    },
    credentials: "include",
  });

  if (!res.ok) {
    throw await normalizeError(res);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  get: <T>(path: string, init?: RequestInit) =>
    apiClient<T>(path, { ...init, method: "GET" }),
  post: <T>(path: string, body?: unknown, init?: RequestInit) =>
    apiClient<T>(path, {
      ...init,
      method: "POST",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
  patch: <T>(path: string, body?: unknown, init?: RequestInit) =>
    apiClient<T>(path, {
      ...init,
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
  delete: <T>(path: string, init?: RequestInit) =>
    apiClient<T>(path, { ...init, method: "DELETE" }),
};
