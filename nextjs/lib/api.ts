import "server-only";

import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { FormState } from "./types";

const sessionCookie = "ruang_post_session";

type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: FormState };

type RequestOptions = {
  method?: "POST" | "PUT" | "DELETE";
  body?: Record<string, FormDataEntryValue | null>;
  authenticated?: boolean;
};

export async function setSession(token: string, expiresAt: string) {
  const secure =
    process.env.SESSION_COOKIE_SECURE === "true" ||
    (process.env.SESSION_COOKIE_SECURE !== "false" && process.env.NODE_ENV === "production");

  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function clearSession() {
  (await cookies()).delete(sessionCookie);
}

export async function requestApi<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  const token = options.authenticated ? (await cookies()).get(sessionCookie)?.value : undefined;
  if (options.authenticated && !token) {
    return { ok: false, status: 401, error: { message: "Silakan masuk kembali." } };
  }

  const baseUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";
  const headers = new Headers({ Accept: "application/json" });
  if (token) headers.set("Authorization", "Bearer " + token);
  if (options.body) headers.set("Content-Type", "application/json");

  try {
    const response = await fetch(baseUrl.replace(/\/$/, "") + path, {
      method: options.method ?? "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) return { ok: true, data: await response.json() as T };

    const status = response.status;
    if (status === 401 || status === 422) {
      const error = await response.json() as FormState;
      return { ok: false, status, error };
    }

    const messages: Record<number, string> = {
      403: "Anda tidak memiliki izin untuk mengubah post ini.",
      404: "Post ini tidak ditemukan.",
      429: "Terlalu banyak percobaan. Coba lagi sebentar.",
    };
    return {
      ok: false,
      status,
      error: { message: messages[status] ?? "Layanan sedang mengalami gangguan. Coba lagi sebentar." },
    };
  } catch {
    return {
      ok: false,
      status: 503,
      error: { message: "Server tidak dapat dihubungi. Coba lagi sebentar." },
    };
  }
}

export async function readApi<T>(path: string): Promise<T> {
  const result = await requestApi<T>(path, { authenticated: true });
  if (result.ok) return result.data;
  if (result.status === 401) redirect("/login");
  if (result.status === 404) notFound();
  throw new Error("Laravel API unavailable (HTTP " + result.status + ")");
}
