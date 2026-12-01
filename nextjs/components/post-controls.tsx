"use client";

import { useActionState, useRef } from "react";
import { deletePost, logout } from "@/app/actions";
import { FormNotice } from "./form-feedback";

export function LogoutButton() {
  const [state, action, pending] = useActionState(logout, {});

  return (
    <form action={action} className="relative">
      <button className="btn btn-ghost border-neutral-content/35 text-neutral-content hover:bg-neutral-content/10"
        disabled={pending}>{pending ? "Memproses…" : "Keluar"}</button>
      {state.message && (
        <div className="absolute right-0 z-10 mt-2 w-56">
          <FormNotice state={state} />
        </div>
      )}
    </form>
  );
}

export function DeletePostButton({ id }: { id: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, action, pending] = useActionState(deletePost.bind(null, id), {});

  return (
    <>
      <button type="button" className="btn btn-error btn-outline" onClick={() => dialog.current?.showModal()}>
        Hapus
      </button>
      <dialog ref={dialog} className="modal" aria-labelledby="delete-title" aria-describedby="delete-description"
        onCancel={(event) => { if (pending) event.preventDefault(); }}>
        <div className="modal-box">
          <h2 id="delete-title" className="text-xl font-bold">Hapus post ini?</h2>
          <p id="delete-description" className="mt-2 mb-4">Post yang sudah dihapus tidak dapat dikembalikan.</p>
          <FormNotice state={state} />
          <form action={action} className="modal-action">
            <button type="button" className="btn" autoFocus disabled={pending}
              onClick={() => dialog.current?.close()}>Batal</button>
            <button className="btn btn-error" disabled={pending}>{pending ? "Menghapus…" : "Hapus post"}</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
