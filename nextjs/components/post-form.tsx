"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { savePost } from "@/app/actions";
import type { Post } from "@/lib/types";
import { FieldError, FormNotice, fieldErrorProps } from "./form-feedback";

export function PostForm({ post }: { post?: Pick<Post, "id" | "title" | "content"> }) {
  const [state, action, pending] = useActionState(savePost.bind(null, post?.id ?? null), {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");

  return (
    <form action={action} className="grid gap-5">
      <FormNotice state={state} />
      <div className="grid gap-1.5">
        <label htmlFor="title" className="text-sm font-medium">Judul</label>
        <input id="title" name="title" className="input w-full text-base" required maxLength={255}
          placeholder="Catatan rapat pekan ini"
          value={title} onChange={(event) => setTitle(event.target.value)} {...fieldErrorProps("title", state)} />
        <FieldError name="title" state={state} />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="content" className="text-sm font-medium">Isi post</label>
        <textarea id="content" name="content" className="textarea w-full resize-y text-base" rows={9}
          placeholder="Tulis ide, ringkasan, atau catatan Anda…"
          required maxLength={10000} value={content} onChange={(event) => setContent(event.target.value)}
          {...fieldErrorProps("content", state)} />
        <FieldError name="content" state={state} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" disabled={pending}>{pending ? "Menyimpan…" : "Simpan post"}</button>
        <Link className="btn btn-ghost" href={post ? "/posts/" + post.id : "/posts"}>Batal</Link>
      </div>
    </form>
  );
}
