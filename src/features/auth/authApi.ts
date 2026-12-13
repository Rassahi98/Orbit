import type { AuthUser, RegisterPayload, Session } from './types';

const BASE_URL = 'https://dummyjson.com';

async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Network error. Check your connection and try again.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message ?? 'Something went wrong. Please retry.');
  }
  return data as T;
}

export async function loginRequest(
  username: string,
  password: string,
): Promise<Session> {
  const data = await post<AuthUser & { accessToken: string }>('/auth/login', {
    username,
    password,
    expiresInMins: 60,
  });
  const { accessToken, id, email, firstName, lastName, image } = data;
  return {
    token: accessToken,
    user: { id, username: data.username, email, firstName, lastName, image },
  };
}

/** DummyJSON simulates registration: it echoes the user but doesn't persist it. */
export async function registerRequest(
  payload: RegisterPayload,
): Promise<{ id: number }> {
  return post<{ id: number }>('/users/add', payload);
}
