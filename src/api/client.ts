const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    credentials: 'include',
  });
  return response.json();
}

export async function apiPost<T>(endpoint: string, data?: unknown): Promise<{ ok: boolean; data: T; status: number }> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: data ? JSON.stringify(data) : undefined,
  });
  const json = await response.json();
  return { ok: response.ok, data: json, status: response.status };
}

export async function apiPut<T>(endpoint: string, data: unknown): Promise<{ ok: boolean; data: T; status: number }> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  const json = await response.json();
  return { ok: response.ok, data: json, status: response.status };
}

export async function apiDelete<T>(endpoint: string): Promise<{ ok: boolean; data: T; status: number }> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  const json = await response.json();
  return { ok: response.ok, data: json, status: response.status };
}
