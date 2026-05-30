import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthSession, SessionUser } from "@/lib/types";

const sessionCookieName = "huntflow-session";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  return {
    anonKey,
    authUrl: `${url.replace(/\/$/, "")}/auth/v1`,
    restUrl: `${url.replace(/\/$/, "")}/rest/v1`,
  };
}

export async function getSession() {
  const cookieStore = await cookies();
  const value = cookieStore.get(sessionCookieName)?.value;

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthSession;
  } catch {
    return null;
  }
}

export async function setSession(session: AuthSession) {
  const cookieStore = await cookies();

  cookieStore.set(sessionCookieName, JSON.stringify(session), {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}

export async function requireSession() {
  const session = await getSession();

  if (!session?.access_token) {
    redirect("/signin");
  }

  return session;
}

export async function getCurrentUser() {
  const session = await requireSession();
  const { anonKey, authUrl } = getSupabaseConfig();
  const response = await fetch(`${authUrl}/user`, {
    cache: "no-store",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (!response.ok) {
    await clearSession();
    redirect("/signin");
  }

  return (await response.json()) as SessionUser;
}

export async function supabaseFetch<T>(
  path: string,
  init: RequestInit = {},
  options: { prefer?: string } = {},
) {
  const session = await requireSession();
  const { anonKey, restUrl } = getSupabaseConfig();
  const headers = new Headers(init.headers);

  headers.set("apikey", anonKey);
  headers.set("Authorization", `Bearer ${session.access_token}`);

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (options.prefer) {
    headers.set("Prefer", options.prefer);
  }

  const response = await fetch(`${restUrl}${path}`, {
    ...init,
    cache: "no-store",
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Supabase request failed.");
  }

  if (response.status === 204) {
    return null as T;
  }

  return (await response.json()) as T;
}

export async function signInWithPassword(email: string, password: string) {
  const { anonKey, authUrl } = getSupabaseConfig();
  const response = await fetch(`${authUrl}/token?grant_type=password`, {
    body: JSON.stringify({ email, password }),
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error_description || data.msg || data.message);
  }

  return data as AuthSession;
}

export async function signUpWithPassword(email: string, password: string) {
  const { anonKey, authUrl } = getSupabaseConfig();
  const response = await fetch(`${authUrl}/signup`, {
    body: JSON.stringify({ email, password }),
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error_description || data.msg || data.message);
  }

  return data as AuthSession;
}
