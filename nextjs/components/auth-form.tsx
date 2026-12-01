"use client";

import { useActionState, useState } from "react";
import { authenticate } from "@/app/actions";
import { FieldError, FormNotice, fieldErrorProps } from "./form-feedback";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const registering = mode === "register";
  const [state, action, pending] = useActionState(authenticate.bind(null, mode), {});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="grid gap-4">
      <FormNotice state={state} />
      {registering && (
        <div className="grid gap-1.5">
          <label htmlFor="name" className="text-sm font-medium">Nama</label>
          <input id="name" name="name" className="input w-full text-base" autoComplete="name"
            placeholder="Nama lengkap"
            required maxLength={100} value={name} onChange={(event) => setName(event.target.value)}
            {...fieldErrorProps("name", state)} />
          <FieldError name="name" state={state} />
        </div>
      )}
      <div className="grid gap-1.5">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" className="input w-full text-base" autoComplete="email"
          placeholder="nama@example.com"
          required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)}
          {...fieldErrorProps("email", state)} />
        <FieldError name="email" state={state} />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="password" className="text-sm font-medium">Kata sandi</label>
        <input id="password" name="password" type="password" className="input w-full text-base" required
          autoComplete={registering ? "new-password" : "current-password"}
          placeholder={registering ? "Minimal 8 karakter" : "Masukkan kata sandi"}
          minLength={registering ? 8 : undefined} maxLength={72} {...fieldErrorProps("password", state)} />
        <FieldError name="password" state={state} />
      </div>
      {registering && (
        <div className="grid gap-1.5">
          <label htmlFor="password_confirmation" className="text-sm font-medium">Ulangi kata sandi</label>
          <input id="password_confirmation" name="password_confirmation" type="password"
            className="input w-full text-base" autoComplete="new-password" placeholder="Ketik ulang kata sandi"
            required minLength={8} maxLength={72} />
        </div>
      )}
      <button className="btn btn-primary mt-2 w-full" disabled={pending}>
        {pending ? "Memproses…" : registering ? "Daftar" : "Masuk"}
      </button>
    </form>
  );
}
