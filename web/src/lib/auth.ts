import { cookies } from "next/headers";

export const SESSION_COOKIE = "halo_session";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
};

export async function getSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const raw = jar.get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as SessionUser;
    if (!parsed?.id || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function encodeSession(user: SessionUser) {
  return encodeURIComponent(JSON.stringify(user));
}
