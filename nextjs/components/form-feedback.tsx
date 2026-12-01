import type { FormState } from "@/lib/types";

export function FormNotice({ state }: { state: FormState }) {
  if (!state.message) return null;

  return (
    <div className="alert alert-error alert-soft" role="alert">
      {state.errors ? "Periksa kembali data yang Anda masukkan." : state.message}
    </div>
  );
}

export function FieldError({ name, state }: { name: string; state: FormState }) {
  const message = state.errors?.[name]?.[0];
  return message ? <p id={name + "-error"} className="text-sm text-red-700">{message}</p> : null;
}

export function fieldErrorProps(name: string, state: FormState) {
  const invalid = Boolean(state.errors?.[name]?.length);
  return {
    "aria-invalid": invalid || undefined,
    "aria-describedby": invalid ? name + "-error" : undefined,
  };
}
