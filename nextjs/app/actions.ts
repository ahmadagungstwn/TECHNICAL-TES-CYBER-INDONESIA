"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearSession, requestApi, setSession } from "@/lib/api";
import type { FormState, Post } from "@/lib/types";

export async function authenticate(
  mode: "login" | "register",
  _state: FormState,
  form: FormData,
): Promise<FormState> {
  const body = { email: form.get("email"), password: form.get("password") };

  if (mode === "register") {
    const result = await requestApi("/register", {
      method: "POST",
      body: {
        ...body,
        name: form.get("name"),
        password_confirmation: form.get("password_confirmation"),
      },
    });
    if (!result.ok) return result.error;
    redirect("/login?registered=1");
  }

  const result = await requestApi<{ token: string; expires_at: string }>("/login", {
    method: "POST",
    body,
  });
  if (!result.ok) return result.error;

  await setSession(result.data.token, result.data.expires_at);
  redirect("/posts");
}

export async function logout(): Promise<FormState> {
  const result = await requestApi("/logout", { method: "POST", authenticated: true });
  if (!result.ok && result.status !== 401) return result.error;

  await clearSession();
  redirect("/login");
}

export async function savePost(id: number | null, _state: FormState, form: FormData): Promise<FormState> {
  const result = await requestApi<{ data: Post }>(id === null ? "/posts" : "/posts/" + id, {
    method: id === null ? "POST" : "PUT",
    body: { title: form.get("title"), content: form.get("content") },
    authenticated: true,
  });

  if (!result.ok) {
    if (result.status === 401) {
      await clearSession();
      redirect("/login");
    }
    return result.error;
  }

  revalidatePath("/posts", "layout");
  redirect("/posts/" + result.data.data.id);
}

export async function deletePost(id: number): Promise<FormState> {
  const result = await requestApi("/posts/" + id, { method: "DELETE", authenticated: true });

  if (!result.ok) {
    if (result.status === 401) {
      await clearSession();
      redirect("/login");
    }
    return result.error;
  }

  revalidatePath("/posts", "layout");
  redirect("/posts");
}
